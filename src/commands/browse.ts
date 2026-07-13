import { User } from "../lib/db";
import { getPostsForUser } from "../lib/db/queries/posts";

export async function handleBrowse(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  const limit = args[0] ? parseInt(args[0]) : 2;
  const posts = await getPostsForUser(user, limit);

  console.log(`Most recent ${posts.length} posts for ${user.name}:`);
  posts.forEach((post) => {
    console.log(`\n${post.posts.title}`);
    console.log(post.posts.publishedAt.toDateString());
    console.log("---");
    console.log(post.posts.description);
    console.log("---");
    console.log(post.posts.url);
    console.log("");
  });
}
