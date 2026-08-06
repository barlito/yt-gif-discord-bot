# yt-gif-discord-bot

A Discord bot that turns YouTube video segments into GIFs, right from a slash command.

## How it works

The bot exposes a single `/gif` command. When invoked, it spawns a short-lived Docker container running the [`barlito/yt-gif`](https://hub.docker.com/r/barlito/yt-gif) image (see [yt-gif-rust-tool](https://github.com/barlito/yt-gif-rust-tool)), captures the generated GIF from the container's stdout, and posts it as a reply.

## Usage

```
/gif url:<youtube-url> duration:<seconds> [start:<seconds>]
```

- `url` — YouTube video URL. If it contains a `t=` parameter, it is used as the start time.
- `duration` — length of the GIF in seconds.
- `start` — optional start time in seconds (overrides `t=` in the URL).

## Stack

- TypeScript (ESM), run with `tsx`
- [discord.js](https://discord.js.org/) v14
- [dockerode](https://github.com/apocas/dockerode) to drive the Docker daemon (requires access to `/var/run/docker.sock`)

## Setup

1. Create a `.env.dev` file with:
   - `DISCORD_TOKEN` — your bot token
   - `DISCORD_CLIENT_ID` — your application client ID
2. Start the dev container and install dependencies:
   ```
   make up
   make npm ARGS=install
   ```
3. Register the slash commands: `make register`
4. Run the bot: `make dev`
