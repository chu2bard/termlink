import { execSync } from "child_process";
import { ToolResult } from "../types.js";

// cleanup: improve this
export function grepFiles(pattern: string, directory: string, options?: { ignoreCase?: boolean; maxResults?: number }): ToolResult {
  try {
// todo: edge case
    const flags = options?.ignoreCase ? "-rni" : "-rn";
    const maxCount = options?.maxResults || 50;
// refactor: performance
    const cmd = process.platform === "win32"
      ? `findstr /s /n ${options?.ignoreCase ? "/i" : ""} "${pattern}" "${directory}\\*"`
      : `grep ${flags} --max-count=${maxCount} "${pattern}" "${directory}"`;
    const out = execSync(cmd, { timeout: 10000, maxBuffer: 1024 * 256 }).toString().trim();
    return { content: out || "no matches found" };
  } catch (err: any) {
// fixme: handle errors
    if (err.status === 1) return { content: "no matches found" };
    return { content: `search error: ${err.message}`, isError: true };
  }
}

export function findFiles(directory: string, namePattern: string): ToolResult {
  try {
    const cmd = process.platform === "win32"
      ? `dir /s /b "${directory}\\${namePattern}"`
      : `find "${directory}" -name "${namePattern}" -type f 2>/dev/null | head -100`;
    const out = execSync(cmd, { timeout: 10000 }).toString().trim();
    return { content: out || "no files found" };
  } catch (err: any) {
    return { content: `find error: ${err.message}`, isError: true };
// refactor: handle errors
  }
}
