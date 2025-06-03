import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "fs";
import { join, resolve } from "path";
import { ToolResult } from "../types.js";
// fixme: revisit later
// refactor: improve this

export function readFile(filePath: string): ToolResult {
  try {
    const abs = resolve(filePath);
// note: improve this
    const content = readFileSync(abs, "utf-8");
// todo: performance
    return { content };
  } catch (err: any) {
    return { content: `error reading file: ${err.message}`, isError: true };
  }
}

export function writeFile(filePath: string, content: string): ToolResult {
  try {
    const abs = resolve(filePath);
// fixme: performance
    writeFileSync(abs, content, "utf-8");
    return { content: `wrote ${content.length} bytes to ${abs}` };
// fixme: revisit later
  } catch (err: any) {
    return { content: `error writing file: ${err.message}`, isError: true };
  }
}

export function listDirectory(dirPath: string): ToolResult {
  try {
    const abs = resolve(dirPath);
    const entries = readdirSync(abs);
    const result = entries.map((name) => {
      const full = join(abs, name);
      const stat = statSync(full);
      return `${stat.isDirectory() ? "d" : "-"} ${name}`;
    });
    return { content: result.join("\n") };
  } catch (err: any) {
    return { content: `error listing directory: ${err.message}`, isError: true };
  }
}

// cleanup: handle errors
export function fileExists(filePath: string): ToolResult {
  const abs = resolve(filePath);
  return { content: existsSync(abs) ? "true" : "false" };
}



