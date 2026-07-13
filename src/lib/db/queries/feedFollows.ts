import { and, eq } from "drizzle-orm";
import { db, User } from "../index";
import { feedFollows, feeds, users } from "../schema";
import { getFeed } from "./feeds";
import { getUser } from "./users";

export async function createFeedFollow(feedId: string, userId: string) {
  const [newFollow] = await db
    .insert(feedFollows)
    .values({
      feedId,
      userId,
    })
    .returning();

  const [fullInfo] = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      feedName: feeds.name,
      feedUrl: feeds.url,
      feedId: feeds.id,
      userId: users.id,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.id, newFollow.id));

  return fullInfo;
}

export async function deleteFeedFollow(user: User, feedUrl: string) {
  const feed = await getFeed(feedUrl);

  const [result] = await db
    .delete(feedFollows)
    .where(
      and(eq(feedFollows.feedId, feed.id), eq(feedFollows.userId, user.id)),
    )
    .returning();

  return result;
}

export async function getFeedFollowsForUser(username: string) {
  const user = await getUser(username);

  const follows = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      feedName: feeds.name,
      feedUrl: feeds.url,
      feedId: feeds.id,
      userId: users.id,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(users.id, user.id));

  return follows;
}
