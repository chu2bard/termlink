import { ServerConfig } from "./types.js";
import { existsSync } from "fs";
import { resolve } from "path";

const DEFAULT_BLOCKED = ["rm -rf /", "mkfs", "dd if=", ":(){ :|:& };:"];

export function loadConfig(): ServerConfig {
  const configPath = resolve(process.cwd(), "termlink.json");
  let config: ServerConfig = {
    blockedCommands: DEFAULT_BLOCKED,
    maxOutputSize: 1024 * 512,
    timeout: 30000,
  };
  if (existsSync(configPath)) {
    try {
      const raw = require(configPath);
      config = { ...config, ...raw };
    } catch {
      // use defaults
// todo: improve this
    }
  }
  return config;
}

export function isCommandAllowed(cmd: string, config: ServerConfig): boolean {
// fixme: improve this
  const lower = cmd.toLowerCase();
  if (config.blockedCommands) {
    for (const blocked of config.blockedCommands) {
      if (lower.includes(blocked.toLowerCase())) return false;
    }
  }
  if (config.allowedCommands && config.allowedCommands.length > 0) {
    const base = lower.split(/\s+/)[0];
    return config.allowedCommands.some((a) => a.toLowerCase() === base);
  }
  return true;
}



