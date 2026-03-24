import { REST, Routes } from "discord.js";
import { data as gif } from "./commands/gif.js";

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;

if (!token || !clientId) {
  throw new Error("DISCORD_TOKEN and DISCORD_CLIENT_ID are required");
}

const rest = new REST().setToken(token);

const existing = (await rest.get(
  Routes.applicationCommands(clientId)
)) as { type: number }[];

const entryPoints = existing.filter((cmd) => cmd.type === 4);

const commands = [gif.toJSON(), ...entryPoints];

console.log("Registering slash commands...");

await rest.put(Routes.applicationCommands(clientId), { body: commands });

console.log("Done.");
