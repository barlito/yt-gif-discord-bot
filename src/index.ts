import { Client, GatewayIntentBits } from "discord.js";
import { execute } from "./commands/gif.js";

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("clientReady", () => {
  console.log(`Logged in as ${client.user?.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "gif") {
    await execute(interaction);
  }
});

client.login(process.env.DISCORD_TOKEN);
