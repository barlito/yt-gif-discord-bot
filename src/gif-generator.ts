import Docker from "dockerode";
import { PassThrough } from "node:stream";

const docker = new Docker({ socketPath: "/var/run/docker.sock" });

export async function generateGif(
  url: string,
  start: number,
  duration: number
): Promise<Buffer> {
  const container = await docker.createContainer({
    Image: "barlito/yt-gif:latest",
    Cmd: ["--start", String(start), url, String(duration)],
    AttachStdout: true,
    AttachStderr: true,
  });

  const stream = await container.attach({
    stream: true,
    stdout: true,
    stderr: true,
  });

  const stdout = new PassThrough();
  const stderr = new PassThrough();
  container.modem.demuxStream(stream, stdout, stderr);

  const chunks: Buffer[] = [];
  stdout.on("data", (chunk: Buffer) => chunks.push(chunk));

  const errors: string[] = [];
  stderr.on("data", (chunk: Buffer) => errors.push(chunk.toString()));

  await container.start();
  const result = await container.wait();
  await container.remove();

  if (result.StatusCode !== 0) {
    throw new Error(errors.join("").trim());
  }

  return Buffer.concat(chunks);
}
