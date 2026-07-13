import { User } from "../lib/db";
import { createFeedFollow } from "../lib/db/queries/feedFollows";
import { getFeed } from "../lib/db/queries/feeds";

export async function handleFollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 1) {
    throw new Error("follow expects one argument 'url'");
  }

  const [url] = args;

  const feed = await getFeed(url);
  if (!feed) {
    throw new Error("no such feed exists");
  }
  const newFollow = await createFeedFollow(feed.id, user.id);

  console.log(`followed ${newFollow.feedName} for ${newFollow.userName}`);
}
