import { setUser } from "../config";

export function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length < 1) {
    throw new Error("login expects one argument: username is required");
  }
  setUser(args[0]);
  console.log(`logged in as ${args[0]}`);
}
