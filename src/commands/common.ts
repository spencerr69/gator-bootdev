type CommandHandler = (cmdName: string, ...args: string[]) => void;

export type CommandsRegistry = {
  [key: string]: CommandHandler;
};

export function registerCommand(
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler,
) {
  registry[cmdName] = handler;
}

export function runCommand(
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
) {
  if (!(cmdName in registry)) {
    throw new Error(`command ${cmdName} not found`);
  }

  registry[cmdName](cmdName, ...args);
}
