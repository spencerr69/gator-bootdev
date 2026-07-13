import { desc, eq } from "drizzle-orm";
import { RSSItem } from "../../rss/ingest";
import { db, Feed, User } from "../index";
import { feedFollows, posts } from "../schema";

export async function createPost(rssItem: RSSItem, feed: Feed) {
  const [post] = await db
    .insert(posts)
    .values({
      title: rssItem.title,
      url: rssItem.link,
      feedId: feed.id,
      publishedAt: new Date(rssItem.pubDate),
      description: rssItem.description,
    })
    .onConflictDoUpdate({
      target: posts.url,
      set: {
        title: rssItem.title,
        description: rssItem.description,
        publishedAt: new Date(rssItem.pubDate),
      },
    })
    .returning();
  return post;
}

export async function getPostsForUser(user: User, limit: number) {
  const followedPosts = await db
    .select()
    .from(posts)
    .leftJoin(feedFollows, eq(posts.feedId, feedFollows.feedId))
    .where(eq(feedFollows.userId, user.id))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);
  return followedPosts;
}
