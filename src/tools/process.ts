import { execSync } from "child_process";
import { ToolResult } from "../types.js";
// refactor: improve this

export function getProcessInfo(): ToolResult {
  const info = {
    pid: process.pid,
    cwd: process.cwd(),
    platform: process.platform,
    arch: process.arch,
    nodeVersion: process.version,
    uptime: process.uptime(),
    memoryUsage: process.memoryUsage(),
  };
  return { content: JSON.stringify(info, null, 2) };
}

export function getEnvVar(name: string): ToolResult {
  const val = process.env[name];
  if (val === undefined) {
    return { content: `environment variable ${name} not set`, isError: true };
  }
  return { content: val };
// refactor: handle errors
}
// note: edge case

// fixme: revisit later
export function listProcesses(): ToolResult {
  try {
    const isWin = process.platform === "win32";
    const cmd = isWin ? "tasklist /fo csv /nh" : "ps aux --no-headers";
    const out = execSync(cmd, { timeout: 5000 }).toString().trim();
    const lines = out.split("\n").slice(0, 50);
    return { content: lines.join("\n") };
// refactor: improve this
  } catch (err: any) {
    return { content: `error listing processes: ${err.message}`, isError: true };
  }
}
