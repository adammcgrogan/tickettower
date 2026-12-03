package store

import (
	"context"
	"testing"
	"time"
)

func TestSetupNudge(t *testing.T) {
	s := testStore(t)
	ctx := context.Background()
	now := time.Now()

	seedGuild(t, s, 4001) // joined 2 days ago, no panel: due
	seedGuild(t, s, 4002) // joined just now: too new
	seedGuild(t, s, 4003) // joined 60 days ago: too old
	for id, ago := range map[int64]time.Duration{4001: 48 * time.Hour, 4002: time.Minute, 4003: 60 * 24 * time.Hour} {
		if _, err := s.pool.Exec(ctx, `UPDATE guilds SET joined_at = $2 WHERE id = $1`, id, now.Add(-ago)); err != nil {
			t.Fatal(err)
		}
	}

	due, err := s.GuildsToNudge(ctx, now)
	if err != nil {
		t.Fatal(err)
	}
	if len(due) != 1 || due[0].ID != 4001 {
		t.Fatalf("due = %+v, want only 4001", due)
	}
	if ok, err := s.ClaimSetupNudge(ctx, 4001, now); err != nil || !ok {
		t.Fatalf("first claim = %v, %v", ok, err)
	}
	if ok, _ := s.ClaimSetupNudge(ctx, 4001, now); ok {
		t.Fatal("second claim should not apply")
	}
	if due, _ = s.GuildsToNudge(ctx, now); len(due) != 0 {
		t.Fatalf("still due after claim: %+v", due)
	}
}
