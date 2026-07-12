import * as process from "node:process";
import { handleAgg } from "./commands/agg";
import {
  CommandsRegistry,
  registerCommand,
  runCommand,
} from "./commands/common";
import { handleLogin } from "./commands/login";
import { handleRegister } from "./commands/register";
import { handleReset } from "./commands/reset";
import { handleUsers } from "./commands/users";

async function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handleLogin);
  registerCommand(registry, "register", handleRegister);
  registerCommand(registry, "reset", handleReset);
  registerCommand(registry, "users", handleUsers);
  registerCommand(registry, "agg", handleAgg);

  const [cmdName, ...args] = process.argv.slice(2);
  if (!cmdName) {
    console.error("not enough arguments were provided");
    process.exit(1);
  }
  try {
    await runCommand(registry, cmdName, ...args);
  } catch (err) {
    if (err instanceof Error) {
      console.error(`Error running command ${cmdName}: ${err.message}`);
    } else {
      console.error(`Error running command ${cmdName}: ${err}`);
    }
    process.exit(1);
  }

  process.exit(0);
}
await main();
