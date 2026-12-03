-- +goose Up
-- When the server owner was sent the one-time "finish setting up" reminder.
ALTER TABLE guilds ADD COLUMN setup_nudged_at TIMESTAMPTZ;

-- +goose Down
ALTER TABLE guilds DROP COLUMN setup_nudged_at;
