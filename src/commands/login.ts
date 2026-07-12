import { setUser } from "../config";
import { getUser } from "../lib/db/queries/users";

export async function handleLogin(cmdName: string, ...args: string[]) {
  if (args.length < 1) {
    throw new Error("login expects one argument: username is required");
  }
  const user = await getUser(args[0]);
  if (!user) {
    throw new Error(`User ${args[0]} does not exist`);
  }
  setUser(user.name);
  console.log(`logged in as ${user.name}`);
}
