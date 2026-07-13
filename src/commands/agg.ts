import { scrapeFeeds } from "../lib/rss/ingest";

export async function handleAgg(cmdName: string, ...args: string[]) {
  if (args.length < 1) {
    throw new Error(
      "agg expects one argument: time between requests is required",
    );
  }

  const durationMs = parseDuration(args[0]);

  const handleError = (error: Error) => {
    console.error(`${error}`);
  };

  console.log(`Collecting feeds every ${args[0]}`);
  scrapeFeeds().catch(handleError);
  const id = setInterval(() => {
    scrapeFeeds().catch(handleError);
  }, durationMs);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(id);
      resolve();
    });
  });
}

function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);
  if (!match) throw new Error(`invalid duration ${durationStr}`);
  const [_, value, unit] = match;
  switch (unit) {
    case "ms":
      return Number(value);
    case "s":
      return Number(value) * 1000;
    case "m":
      return Number(value) * 60 * 1000;
    case "h":
      return Number(value) * 60 * 60 * 1000;
    default:
      throw new Error(`invalid duration ${durationStr}`);
  }
}
