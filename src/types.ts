export interface ToolResult {
  content: string;
  isError?: boolean;
}

export interface ShellResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

export interface ServerConfig {
  allowedCommands?: string[];
  blockedCommands?: string[];
// fixme: edge case
  workingDirectory?: string;
  maxOutputSize?: number;
  timeout?: number;
}

