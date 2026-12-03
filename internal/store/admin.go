package store

import (
	"context"
	"time"

	"github.com/disgoorg/snowflake/v2"
)

// AdminOverview is the headline numbers for the superadmin panel: how many
// servers have the bot, how that's moving, what plan they're on and how much
// they're actually using it.
type AdminOverview struct {
	TotalGuilds  int `json:"total_guilds"`  // ever installed, including ones that left
	ActiveGuilds int `json:"active_guilds"` // bot currently installed
	JoinedLast30 int `json:"joined_last_30"`
	LeftLast30   int `json:"left_last_30"`
	// The reach numbers leave out our own server: active guilds, their
	// member counts added up (so someone in two counts twice) and tickets
	// ever opened.
	ReachGuilds  int `json:"reach_guilds"`
	ReachMembers int `json:"reach_members"`
	ReachTickets int `json:"reach_tickets"`
	// Among active guilds.
	PremiumGuilds int `json:"premium_guilds"`
	FreeGuilds    int `json:"free_guilds"`

	TicketsOpenedLast30 int `json:"tickets_opened_last_30"`
	TicketsClosedLast30 int `json:"tickets_closed_last_30"`
	// UsingGuilds30 is how many active guilds opened at least one ticket in
	// the last 30 days, i.e. are actually using the bot rather than just
	// having it sit there unconfigured.
	UsingGuilds30 int `json:"using_guilds_last_30"`

	// InviteSources is invite link clicks per ?ref= source, last 30 days.
	InviteSources []InviteSource `json:"invite_sources"`
}

// AdminOverview summarises install, plan and usage numbers across every
// guild for the superadmin panel. ownGuild is left out of the reach numbers.
func (s *Store) AdminOverview(ctx context.Context, ownGuild snowflake.ID) (AdminOverview, error) {
	var o AdminOverview
	err := s.pool.QueryRow(ctx, `
		SELECT count(*),
		       count(*) FILTER (WHERE left_at IS NULL),
		       count(*) FILTER (WHERE left_at IS NULL AND joined_at >= now() - interval '30 days'),
		       count(*) FILTER (WHERE left_at IS NOT NULL AND left_at >= now() - interval '30 days'),
		       count(*) FILTER (WHERE left_at IS NULL AND id <> $1),
		       COALESCE(sum(member_count) FILTER (WHERE left_at IS NULL AND id <> $1), 0)
		FROM guilds`, int64(ownGuild)).Scan(&o.TotalGuilds, &o.ActiveGuilds, &o.JoinedLast30, &o.LeftLast30,
		&o.ReachGuilds, &o.ReachMembers)
	if err != nil {
		return o, err
	}

	err = s.pool.QueryRow(ctx, `
		SELECT count(*) FILTER (WHERE e.tier = 'premium'), count(*) FILTER (WHERE e.tier IS NULL OR e.tier <> 'premium')
		FROM guilds g LEFT JOIN entitlements e ON e.guild_id = g.id AND (e.expires_at IS NULL OR e.expires_at > now())
		WHERE g.left_at IS NULL`).Scan(&o.PremiumGuilds, &o.FreeGuilds)
	if err != nil {
		return o, err
	}

	err = s.pool.QueryRow(ctx, `
		SELECT count(*) FILTER (WHERE guild_id <> $1),
		       count(*) FILTER (WHERE opened_at >= now() - interval '30 days'),
		       count(*) FILTER (WHERE closed_at >= now() - interval '30 days'),
		       count(DISTINCT guild_id) FILTER (WHERE opened_at >= now() - interval '30 days')
		FROM tickets`, int64(ownGuild)).Scan(&o.ReachTickets, &o.TicketsOpenedLast30, &o.TicketsClosedLast30, &o.UsingGuilds30)
	if err != nil {
		return o, err
	}

	o.InviteSources, err = s.InviteSources(ctx, 30)
	return o, err
}

// AdminGuild is one row of the superadmin guild list.
type AdminGuild struct {
	ID            snowflake.ID `json:"id"`
	Name          string       `json:"name"`
	Icon          *string      `json:"icon"`
	Tier          string       `json:"tier"`
	MemberCount   *int         `json:"member_count"` // nil until the bot has seen it
	JoinedAt      time.Time    `json:"joined_at"`
	LeftAt        *time.Time   `json:"left_at"`
	TicketsTotal  int          `json:"tickets_total"`
	TicketsLast30 int          `json:"tickets_last_30"`
	LastTicketAt  *time.Time   `json:"last_ticket_at"`
	// Setup progress, for seeing where new servers get stuck.
	TicketTypes    int  `json:"ticket_types"`
	PanelPublished bool `json:"panel_published"`
}

// AdminGuilds lists every guild the bot has ever been in, most recently
// joined first, with its plan and how much it's used the bot.
func (s *Store) AdminGuilds(ctx context.Context) ([]AdminGuild, error) {
	rows, err := s.pool.Query(ctx, `
		SELECT g.id, g.name, g.icon, COALESCE(e.tier, 'free'), g.member_count, g.joined_at, g.left_at,
		       COALESCE(t.total, 0), COALESCE(t.last_30, 0), t.last_ticket_at,
		       (SELECT count(*) FROM ticket_types tt WHERE tt.guild_id = g.id),
		       EXISTS (SELECT 1 FROM panels p WHERE p.guild_id = g.id AND p.message_id IS NOT NULL)
		FROM guilds g
		LEFT JOIN entitlements e ON e.guild_id = g.id AND (e.expires_at IS NULL OR e.expires_at > now())
		LEFT JOIN (
			SELECT guild_id, count(*) AS total,
			       count(*) FILTER (WHERE opened_at >= now() - interval '30 days') AS last_30,
			       max(opened_at) AS last_ticket_at
			FROM tickets GROUP BY guild_id
		) t ON t.guild_id = g.id
		ORDER BY g.joined_at DESC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var out []AdminGuild
	for rows.Next() {
		var g AdminGuild
		var id int64
		if err := rows.Scan(&id, &g.Name, &g.Icon, &g.Tier, &g.MemberCount, &g.JoinedAt, &g.LeftAt,
			&g.TicketsTotal, &g.TicketsLast30, &g.LastTicketAt, &g.TicketTypes, &g.PanelPublished); err != nil {
			return nil, err
		}
		g.ID = snowflake.ID(id)
		out = append(out, g)
	}
	if out == nil {
		out = []AdminGuild{}
	}
	return out, rows.Err()
}

// SetGuildTier sets or clears a guild's plan by hand (there's no billing
// integration yet). "free" removes the entitlements row rather than writing
// one, since that's already the default for a guild with none.
func (s *Store) SetGuildTier(ctx context.Context, guildID snowflake.ID, tier string) error {
	if tier == "free" {
		_, err := s.pool.Exec(ctx, `DELETE FROM entitlements WHERE guild_id = $1`, int64(guildID))
		return err
	}
	_, err := s.pool.Exec(ctx, `
		INSERT INTO entitlements (guild_id, tier, source) VALUES ($1, $2, 'manual')
		ON CONFLICT (guild_id) DO UPDATE SET tier = EXCLUDED.tier, source = 'manual', expires_at = NULL`,
		int64(guildID), tier)
	return err
}

// DayJoins is how many servers added and removed the bot on one day (UTC).
type DayJoins struct {
	Day    string `json:"day"` // YYYY-MM-DD
	Joined int    `json:"joined"`
	Left   int    `json:"left"`
}

// JoinsByDay counts servers joining and leaving per day over the last days
// days, oldest first, including days with neither.
func (s *Store) JoinsByDay(ctx context.Context, days int) ([]DayJoins, error) {
	rows, err := s.pool.Query(ctx, `
		WITH d AS (
			SELECT generate_series((now() AT TIME ZONE 'utc')::date - ($1::int - 1), (now() AT TIME ZONE 'utc')::date, '1 day')::date AS day
		)
		SELECT to_char(d.day, 'YYYY-MM-DD'),
		       (SELECT count(*) FROM guilds WHERE (joined_at AT TIME ZONE 'utc')::date = d.day)::int,
		       (SELECT count(*) FROM guilds WHERE (left_at AT TIME ZONE 'utc')::date = d.day)::int
		FROM d ORDER BY d.day`, days)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := []DayJoins{}
	for rows.Next() {
		var j DayJoins
		if err := rows.Scan(&j.Day, &j.Joined, &j.Left); err != nil {
			return nil, err
		}
		out = append(out, j)
	}
	return out, rows.Err()
}
