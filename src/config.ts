import * as fs from "node:fs";
import os from "node:os";
import * as path from "node:path";

type Config = {
  dbUrl: string;
  currentUserName: string;
};
const configPath = path.join(os.homedir(), ".gatorconfig.json");

export function setUser(user: string) {
  const config = readConfig();
  config.currentUserName = user;
  writeConfig(config);
}

export function readConfig(): Config {
  const content = JSON.parse(fs.readFileSync(configPath, "utf-8"));
  return validateConfig(content);
}

function writeConfig(config: Config) {
  fs.writeFileSync(
    configPath,
    JSON.stringify({
      db_url: config.dbUrl,
      current_user_name: config.currentUserName,
    }),
    "utf-8",
  );
}

function validateConfig(rawConfig: any): Config {
  if (!rawConfig.db_url || !rawConfig.current_user_name) {
    return {
      dbUrl: rawConfig.db_url ?? "",
      currentUserName: rawConfig.current_user_name ?? "",
    } as Config;
  }
  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };
}
