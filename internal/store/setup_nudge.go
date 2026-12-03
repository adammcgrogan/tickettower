package store

import (
	"context"
	"time"

	"github.com/disgoorg/snowflake/v2"
)

// Servers that haven't published a panel get one reminder, between a day and
// a month after the bot joined. Older servers are left alone.
const (
	setupNudgeAfter  = 24 * time.Hour
	setupNudgeWithin = 30 * 24 * time.Hour
)

// NudgeGuild is a server due its setup reminder.
type NudgeGuild struct {
	ID      snowflake.ID
	OwnerID snowflake.ID
	Name    string
}

// GuildsToNudge lists active servers that joined long enough ago but haven't
// published a ticket panel and haven't been reminded yet.
func (s *Store) GuildsToNudge(ctx context.Context, now time.Time) ([]NudgeGuild, error) {
	rows, err := s.pool.Query(ctx, `
		SELECT g.id, g.owner_id, g.name FROM guilds g
		WHERE g.left_at IS NULL AND g.setup_nudged_at IS NULL
		  AND g.joined_at <= $1 AND g.joined_at > $2
		  AND NOT EXISTS (SELECT 1 FROM panels p WHERE p.guild_id = g.id AND p.message_id IS NOT NULL)`,
		now.Add(-setupNudgeAfter), now.Add(-setupNudgeWithin))
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []NudgeGuild
	for rows.Next() {
		var g NudgeGuild
		var id, owner int64
		if err := rows.Scan(&id, &owner, &g.Name); err != nil {
			return nil, err
		}
		g.ID, g.OwnerID = snowflake.ID(id), snowflake.ID(owner)
		out = append(out, g)
	}
	return out, rows.Err()
}

// ClaimSetupNudge records that the reminder is being sent, and reports whether
// this call was the one to do it, so it's never sent twice.
func (s *Store) ClaimSetupNudge(ctx context.Context, id snowflake.ID, now time.Time) (bool, error) {
	tag, err := s.pool.Exec(ctx,
		`UPDATE guilds SET setup_nudged_at = $2 WHERE id = $1 AND setup_nudged_at IS NULL`, int64(id), now)
	return tag.RowsAffected() == 1, err
}
