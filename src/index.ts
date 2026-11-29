import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { getCogHealth, MAX_COG_LEVEL, MIN_COG_LEVEL } from "./cog.ts";
import { serveStdio } from "@modelcontextprotocol/server/stdio";

function createServer(): McpServer {
  const server = new McpServer({ name: "ttr-mcp", version: "1.0.0" });

  server.registerTool(
    "get-cog-health",
    {
      description: "Get the amount of health a specified level of cog has",
      inputSchema: z.object({
        level: z.int(),
      }),
      outputSchema: z.object({
        level: z.int().min(MIN_COG_LEVEL).max(MAX_COG_LEVEL),
        health: z.int(),
      }),
    },
    ({ level }) => {
      const health = getCogHealth(level);
      const response = { level, health };
      return Promise.resolve({
        content: [{ type: "text", text: JSON.stringify(response) }],
        structuredContent: response,
      });
    },
  );

  server.registerTool(
    "list-cog-levels",
    {
      description: "Returns an array of all valid cog levels",
      outputSchema: z.object({
        levels: z.array(z.int()),
      }),
      annotations: { readOnlyHint: true },
    },
    () => {
      const levels = Array.from(
        { length: MAX_COG_LEVEL - MIN_COG_LEVEL + 1 },
        (_, i) => MIN_COG_LEVEL + i,
      );
      const response = { levels };
      return Promise.resolve({
        content: [{ type: "text", text: JSON.stringify(response) }],
        structuredContent: response,
      });
    },
  );

  return server;
}

serveStdio(createServer);
