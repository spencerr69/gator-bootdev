import { eq } from "drizzle-orm";
import { db } from "..";
import { users } from "../schema";

export async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name }).returning();
  return result;
}

export async function getUser(name: string) {
  const [result] = await db.select().from(users).where(eq(users.name, name));
  return result;
}

export async function truncateUsers() {
  await db.execute("TRUNCATE TABLE users CASCADE");
  console.log("Reset all users lol");
}

export async function getUsers() {
  const results = await db.select({ name: users.name }).from(users);
  return results;
}
