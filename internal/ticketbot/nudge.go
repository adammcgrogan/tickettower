package ticketbot

import (
	"context"
	"fmt"
	"log/slog"
	"strings"
	"time"

	"github.com/disgoorg/disgo/discord"
	"github.com/disgoorg/disgo/rest"
	"github.com/disgoorg/snowflake/v2"

	"github.com/adammcgrogan/tickettower/internal/store"
)

const setupNudgeInterval = time.Hour

// nudgeUnfinishedSetups messages the owner of each server that added the bot
// but never published a ticket panel, once, a day or more after it joined.
func (b *Bot) nudgeUnfinishedSetups(ctx context.Context) {
	ticker := time.NewTicker(setupNudgeInterval)
	defer ticker.Stop()
	for {
		b.runSetupNudges(ctx, time.Now())
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
		}
	}
}

func (b *Bot) runSetupNudges(ctx context.Context, now time.Time) {
	due, err := b.store.GuildsToNudge(ctx, now)
	if err != nil {
		if ctx.Err() == nil {
			b.log.Error("failed to find servers to nudge", slog.Any("err", err))
		}
		return
	}
	for _, g := range due {
		if ok, err := b.store.ClaimSetupNudge(ctx, g.ID, now); err != nil || !ok {
			continue
		}
		b.dmSetupNudge(ctx, g)
	}
}

// setupMessage is the "get started" message, for the welcome and the reminder.
func (b *Bot) setupMessage(guildID snowflake.ID, title, desc string) discord.MessageCreate {
	url := fmt.Sprintf("%s/servers/%s", b.cfg.PublicURL, guildID)
	msg := discord.NewMessageCreate()
	// Discord rejects link buttons to non-https URLs.
	if strings.HasPrefix(url, "https://") {
		msg = msg.AddActionRow(discord.NewLinkButton("Set up tickets", url))
	} else {
		desc += "\n" + url
	}
	return msg.WithEmbeds(discord.NewEmbed().WithTitle(title).WithDescription(desc).WithColor(colorAccent))
}

// dmOwner sends a message to a server's owner. Best effort: they may have
// direct messages closed.
func (b *Bot) dmOwner(ctx context.Context, ownerID snowflake.ID, msg discord.MessageCreate) bool {
	dm, err := b.rest.CreateDMChannel(ownerID, rest.WithCtx(ctx))
	if err != nil {
		return false
	}
	_, err = b.rest.CreateMessage(dm.ID(), msg, rest.WithCtx(ctx))
	return err == nil
}

func (b *Bot) dmSetupNudge(ctx context.Context, g store.NudgeGuild) {
	desc := fmt.Sprintf("%s is added to **%s**, but members can't open tickets yet because no ticket panel "+
		"has been posted.\n\nIt takes about a minute: pick where tickets open and who handles them, then "+
		"publish. If something got in the way, the setup check on the Home page shows what's missing.",
		b.cfg.AppName, g.Name)
	if !b.dmOwner(ctx, g.OwnerID, b.setupMessage(g.ID, "Finish setting up "+b.cfg.AppName, desc)) {
		b.log.Info("couldn't send setup reminder", slog.String("guild_id", g.ID.String()))
	}
}
