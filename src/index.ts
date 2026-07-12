import * as process from "node:process";
import {
  CommandsRegistry,
  registerCommand,
  runCommand,
} from "./commands/common";
import { handlerLogin } from "./commands/login";

function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);

  const [cmdName, ...args] = process.argv.slice(2);
  if (!cmdName) {
    console.error("not enough arguments were provided");
    process.exit(1);
  }
  try {
    runCommand(registry, cmdName, ...args);
  } catch (err) {
    if (err instanceof Error) {
      console.error(`Error running command ${cmdName}: ${err.message}`);
    } else {
      console.error(`Error running command ${cmdName}: ${err}`);
    }
    process.exit(1);
  }
}
main();
