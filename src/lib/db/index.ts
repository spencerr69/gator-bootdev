import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { readConfig } from "../../config";
import * as schema from "./schema";
import { feeds, users } from "./schema";

const config = readConfig();
const conn = postgres(config.dbUrl);
export const db = drizzle(conn, { schema });

export type Feed = typeof feeds.$inferSelect;
export type User = typeof users.$inferSelect;
