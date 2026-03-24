import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
} from "discord.js";
import { generateGif } from "../gif-generator.js";

export const data = new SlashCommandBuilder()
  .setName("gif")
  .setDescription("Generate a GIF from a YouTube video")
  .addStringOption((option) =>
    option
      .setName("url")
      .setDescription("YouTube video URL")
      .setRequired(true)
  )
  .addIntegerOption((option) =>
    option
      .setName("duration")
      .setDescription("Duration of the GIF in seconds")
      .setRequired(true)
  )
  .addIntegerOption((option) =>
    option
      .setName("start")
      .setDescription("Start time in seconds (overrides t= param in URL)")
      .setRequired(false)
  );

function cleanUrl(rawUrl: string): string {
  return rawUrl
    .replace(/\\/g, "")
    .replace(/^<|>$/g, "")
    .trim();
}

function extractStart(url: URL, start: number | null): number | null {
  if (start !== null) return start;
  const t = url.searchParams.get("t");
  return t !== null ? parseInt(t) : null;
}

export async function execute(
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const rawUrl = interaction.options.getString("url", true);
  const duration = interaction.options.getInteger("duration", true);
  const startOption = interaction.options.getInteger("start");

  const url = cleanUrl(rawUrl);

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    await interaction.reply({ content: "Invalid URL.", ephemeral: true });
    return;
  }

  const start = extractStart(parsedUrl, startOption);
  if (start === null) {
    await interaction.reply({
      content:
        "No start time found. Add `t=` to the URL or use the `start` option.",
      ephemeral: true,
    });
    return;
  }

  await interaction.deferReply();

  try {
    const gif = await generateGif(url, start, duration);
    await interaction.editReply({
      files: [{ attachment: gif, name: "output.gif" }],
    });
  } catch (e) {
    await interaction.editReply({
      content: `Failed to generate GIF: ${e instanceof Error ? e.message : String(e)}`,
    });
  }
}
