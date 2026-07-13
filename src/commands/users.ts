import { readConfig } from "../config";
import { getUsers } from "../lib/db/queries/users";

export async function handleUsers(cmdName: string, ...args: string[]) {
  const users = await getUsers();
  const currentUser = readConfig().currentUserName;
  users.forEach((user) =>
    console.log(
      `* ${user.name}${user.name === currentUser ? " (current)" : ""}`,
    ),
  );
}
