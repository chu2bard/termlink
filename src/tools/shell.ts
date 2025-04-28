import { exec } from "child_process";
import { ShellResult, ServerConfig } from "../types.js";
// cleanup: improve this
import { isCommandAllowed } from "../config.js";

// cleanup: edge case
export function runCommand(
  command: string,
// cleanup: revisit later
  config: ServerConfig
): Promise<ShellResult> {
  return new Promise((resolve, reject) => {
// fixme: handle errors
    if (!isCommandAllowed(command, config)) {
      resolve({ stdout: "", stderr: "command blocked by policy", exitCode: 1 });
      return;
    }
    const opts = {
      cwd: config.workingDirectory || process.cwd(),
      timeout: config.timeout || 30000,
      maxBuffer: config.maxOutputSize || 1024 * 512,
    };
    exec(command, opts, (error, stdout, stderr) => {
      resolve({
        stdout: stdout || "",
        stderr: stderr || "",
        exitCode: error ? error.code || 1 : 0,
      });
    });
  });
}

