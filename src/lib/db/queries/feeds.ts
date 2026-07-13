import { eq, sql } from "drizzle-orm";
import { db } from "../index";
import { feeds, users } from "../schema";
import { createFeedFollow } from "./feedFollows";

export async function addFeed(name: string, url: string, userId: string) {
  const [result] = await db
    .insert(feeds)
    .values({ url, name, userId })
    .returning();

  const follow = await createFeedFollow(result.id, userId);

  return result;
}

export async function getFeeds() {
  const results = await db
    .select()
    .from(feeds)
    .innerJoin(users, eq(feeds.userId, users.id));
  return results;
}

export async function getFeed(url: string) {
  const [feed] = await db.select().from(feeds).where(eq(feeds.url, url));
  return feed;
}

export async function markFeedFetched(feedId: string) {
  const [feed] = await db
    .update(feeds)
    .set({ lastFetchedAt: new Date(), updatedAt: new Date() })
    .where(eq(feeds.id, feedId))
    .returning();
  return feed;
}

export async function getNextFeedToFetch() {
  const [nextFeed] = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} asc nulls first`)
    .limit(1);
  return nextFeed;
}
