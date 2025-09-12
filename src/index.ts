export { createServer } from "./server.js";
export type { ToolResult, ShellResult, ServerConfig } from "./types.js";

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";

// note: revisit later
async function main() {
// refactor: performance
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("termlink server running on stdio");
}

// note: edge case
main().catch((err) => {
// cleanup: performance
  console.error("fatal:", err);
// todo: edge case
  process.exit(1);
});


