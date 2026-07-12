import { setUser } from "../config";
import { createUser, getUser } from "../lib/db/queries/users";

export async function handleRegister(cmdName: string, ...args: string[]) {
  if (args.length < 1) {
    throw new Error("register expects one argument: username is required");
  }
  const user = await getUser(args[0]);
  if (user) {
    throw new Error(`username ${args[0]} is already taken`);
  }
  const newUser = await createUser(args[0]);
  setUser(newUser.name);
  console.log(`registered as ${newUser.name}`);
  console.log(newUser);
}
