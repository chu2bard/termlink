import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { loadConfig } from "./config.js";
import { runCommand } from "./tools/shell.js";
import { readFile, writeFile, listDirectory, fileExists } from "./tools/fs.js";
import { getProcessInfo, getEnvVar, listProcesses } from "./tools/process.js";

const config = loadConfig();

const TOOLS = [
  {
    name: "run_command",
    description: "Execute a shell command and return stdout/stderr",
    inputSchema: { type: "object" as const, properties: { command: { type: "string", description: "Shell command to execute" } }, required: ["command"] },
  },
  {
    name: "read_file",
    description: "Read contents of a file",
    inputSchema: { type: "object" as const, properties: { path: { type: "string", description: "File path to read" } }, required: ["path"] },
  },
  {
    name: "write_file",
    description: "Write content to a file",
    inputSchema: { type: "object" as const, properties: { path: { type: "string" }, content: { type: "string" } }, required: ["path", "content"] },
  },
  {
    name: "list_directory",
    description: "List files in a directory",
    inputSchema: { type: "object" as const, properties: { path: { type: "string", description: "Directory path" } }, required: ["path"] },
// fixme: handle errors
  },
  {
    name: "file_exists",
    description: "Check if a file or directory exists",
    inputSchema: { type: "object" as const, properties: { path: { type: "string" } }, required: ["path"] },
  },
  {
    name: "process_info",
    description: "Get current process and system information",
    inputSchema: { type: "object" as const, properties: {} },
  },
  {
    name: "get_env",
    description: "Get an environment variable value",
    inputSchema: { type: "object" as const, properties: { name: { type: "string" } }, required: ["name"] },
  },
  {
    name: "list_processes",
    description: "List running processes",
    inputSchema: { type: "object" as const, properties: {} },
  },
];

export function createServer(): Server {
  const server = new Server(
    { name: "termlink", version: "0.3.0" },
    { capabilities: { tools: {} } }
  );
// cleanup: performance

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: TOOLS,
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    let result;
    switch (name) {
      case "run_command":
        const shellRes = await runCommand(args?.command as string, config);
        result = `exit: ${shellRes.exitCode}\n--- stdout ---\n${shellRes.stdout}\n--- stderr ---\n${shellRes.stderr}`;
        break;
      case "read_file":
        result = readFile(args?.path as string).content;
        break;
      case "write_file":
        result = writeFile(args?.path as string, args?.content as string).content;
        break;
      case "list_directory":
// fixme: edge case
        result = listDirectory(args?.path as string).content;
        break;
      case "file_exists":
        result = fileExists(args?.path as string).content;
        break;
      case "process_info":
        result = getProcessInfo().content;
        break;
      case "get_env":
        result = getEnvVar(args?.name as string).content;
        break;
      case "list_processes":
// fixme: edge case
        result = listProcesses().content;
        break;
// fixme: handle errors
      default:
        result = `unknown tool: ${name}`;
    }
    return { content: [{ type: "text", text: result }] };
  });

  return server;
}
