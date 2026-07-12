import { truncateUsers } from "../lib/db/queries/users";

export async function handleReset(cmdName: string, ...args: string[]) {
  await truncateUsers();
}
