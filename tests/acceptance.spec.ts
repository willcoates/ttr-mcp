import { afterAll, describe, expect, it } from "vitest";
import { Client, TextContent } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const client = new Client({ name: "test-client", version: "0.0.1" });
const transport = new StdioClientTransport({ command: "node", args: ["src/index.ts"] });

await client.connect(transport);

afterAll(async () => {
  await client.close();
});

describe("get-cog-health", () => {
  describe("when given a valid cog level", async () => {
    const args = { level: 1 };

    const result = await client.callTool({ name: "get-cog-health", arguments: args });

    it("returns the cog's health as structured content", () => {
      expect(result.structuredContent).toEqual({ level: 1, health: 6 });
    });

    it("returns the cogs's health as a JSON string in content", () => {
      expect(result.content).toHaveLength(1);
      expect(result.content[0].type).toBe("text");
      const textContent = result.content[0] as TextContent;
      const decodedContent = JSON.parse(textContent.text);
      expect(decodedContent).toEqual({ level: 1, health: 6 });
    });
  });

  it.each([0, 21])("when given an invalid cog level ($0) returns an error", async (level) => {
    const args = { level };

    const result = await client.callTool({ name: "get-cog-health", arguments: args });

    expect(result.isError).toBe(true);
  });
});

describe("list-cog-levels", () => {
  describe("when invoked", async () => {
    const result = await client.callTool({ name: "list-cog-levels" });

    it("returns an array of all cog levels as structured content", () => {
      expect(result.structuredContent).toEqual({
        levels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      });
    });

    it("returns an array of all cogs level as a JSON string in content", () => {
      expect(result.content).toHaveLength(1);
      expect(result.content[0].type).toBe("text");
      const textContent = result.content[0] as TextContent;
      const decodedContent = JSON.parse(textContent.text);
      expect(decodedContent).toEqual({
        levels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      });
    });
  });
});
