# channel-welcomer

Slack bot that welcomes people when they join a channel:

> hii welcome to my kitchen! @newperson
> (@wkc get in here!!!)

## Setup

1. Go to <https://api.slack.com/apps> → **Create New App** → **From a manifest**, pick your workspace and paste in [`manifest.yml`](manifest.yml).
2. **Basic Information → App-Level Tokens** → generate a token with the `connections:write` scope. That's your `SLACK_APP_TOKEN` (`xapp-...`).
3. **Install App** → install to the workspace. Copy the **Bot User OAuth Token** — that's your `SLACK_BOT_TOKEN` (`xoxb-...`).
4. Copy `.env.example` to `.env` and fill it in. `PING_USER_ID` is the Slack member ID of whoever should get pinged (in Slack: profile → ⋮ → Copy member ID).
5. Invite the bot to your channel: `/invite @kitchen-welcome`.

## Run

```sh
npm install
node --env-file=.env src/index.js
```

Or with Docker:

```sh
docker build -t channel-welcomer .
docker run --env-file .env channel-welcomer
```

It uses Socket Mode, so it needs no public URL — it just has to stay running somewhere.

## Config

| Variable | Required | What it does |
| --- | --- | --- |
| `SLACK_BOT_TOKEN` | yes | Bot token (`xoxb-...`) |
| `SLACK_APP_TOKEN` | yes | App-level token (`xapp-...`) for Socket Mode |
| `PING_USER_ID` | yes | Member ID of the person to ping |
| `WELCOME_CHANNEL_IDS` | no | Comma-separated channel IDs to welcome in. Blank = every channel the bot is in |
| `WELCOME_MESSAGE` | no | Custom message. `{user}` = who joined, `{ping}` = `PING_USER_ID` |
