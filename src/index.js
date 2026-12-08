import bolt from "@slack/bolt";

const { App } = bolt;

const {
  SLACK_BOT_TOKEN,
  SLACK_APP_TOKEN,
  WELCOME_CHANNEL_IDS = "", // comma-separated channel IDs; empty = every channel the bot is in
  PING_USER_ID, // the person to ping when someone joins (e.g. wkc)
  WELCOME_MESSAGE = "hii welcome to my kitchen! {user}\n({ping} get in here!!!)",
} = process.env;

for (const [name, value] of Object.entries({ SLACK_BOT_TOKEN, SLACK_APP_TOKEN, PING_USER_ID })) {
  if (!value) {
    console.error(`Missing required env var ${name}`);
    process.exit(1);
  }
}

const channels = new Set(
  WELCOME_CHANNEL_IDS.split(",").map((c) => c.trim()).filter(Boolean),
);

const app = new App({
  token: SLACK_BOT_TOKEN,
  appToken: SLACK_APP_TOKEN,
  socketMode: true,
});

app.event("member_joined_channel", async ({ event, client, logger }) => {
  if (channels.size && !channels.has(event.channel)) return;

  const text = WELCOME_MESSAGE
    .replaceAll("{user}", `<@${event.user}>`)
    .replaceAll("{ping}", `<@${PING_USER_ID}>`);

  try {
    await client.chat.postMessage({ channel: event.channel, text });
  } catch (err) {
    logger.error(`Failed to welcome ${event.user} in ${event.channel}:`, err);
  }
});

await app.start();
console.log("channel-welcomer is running");
