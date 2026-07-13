import { User } from "../lib/db";
import { deleteFeedFollow } from "../lib/db/queries/feedFollows";

export async function handleUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 1) {
    throw new Error("No feed URL provided");
  }

  const unfollow = await deleteFeedFollow(user, args[0]);
  if (!unfollow) {
    throw new Error(`Could not unfollow ${args[0]} - is this URL correct?`);
  }

  console.log(`unfollowed ${args[0]} for user ${user.name}`);
}
