import { getFeeds } from "../lib/db/queries/feeds";

export async function handleFeeds(cmdName: string) {
  const feeds = await getFeeds();

  feeds.forEach((feed) => {
    console.log(`${feed.users.name}\t| ${feed.feeds.name} - ${feed.feeds.url}`);
  });
}
