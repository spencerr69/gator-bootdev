import { Feed, User } from "../lib/db";
import { addFeed } from "../lib/db/queries/feeds";

export async function handleAddFeed(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 2) {
    throw new Error("addfeed expects two arguments: name and URL are required");
  }

  const [name, url] = args;

  const feed = await addFeed(name, url, user.id);

  printFeed(feed, user);
}

function printFeed(feed: Feed, user: User) {
  console.log(`${user.name}\t| ${feed.name} - ${feed.url}`);
}
