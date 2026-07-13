import { User } from "../lib/db";
import { getFeedFollowsForUser } from "../lib/db/queries/feedFollows";

export async function handleFollowing(cmdName: string, user: User) {
  const follows = await getFeedFollowsForUser(user.name);

  console.log(`${user.name} is following:`);
  follows.forEach((follow) => {
    console.log(`\t| ${follow.feedName} - ${follow.feedUrl}`);
  });
}
