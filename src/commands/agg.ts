import { fetchFeed } from "../lib/rss/ingest";

export async function handleAgg(cmdName: string, ...args: string[]) {
  // if (args.length < 1) {
  //   throw new Error("agg expects one argument: feed URL is required");
  // }

  const url = "https://www.wagslane.dev/index.xml";
  console.log(JSON.stringify(await fetchFeed(url)));
}
