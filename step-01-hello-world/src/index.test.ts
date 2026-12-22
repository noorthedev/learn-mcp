import { describe, it, expect } from "vitest";
import worker from "./index";

/**
 * Step 01: Greet Tool - Concurrent MCP HTTP Requests
 * Tests the default-exported Worker handler.
 * Each test initiates a fresh HTTP request to simulate MCP streamable HTTP transport.
 */

describe("Step 01: Greet Tool - Concurrent Requests", () => {
  const testNames = [
    "Alice", "Bob", "Charlie", "David", "Eve",
    "Frank", "Grace", "Henry", "Irene", "Jack",
    "Kate", "Leo", "Mia", "Nathan", "Olivia",
    "Peter", "Quinn", "Rachel", "Sam", "Tina"
  ];

  async function callGreetTool(name: string) {
    // MCP over HTTP: standard JSON-RPC 2.0 call
    const response = await worker.fetch(
      new Request("http://localhost/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Host": "localhost", "Accept": "application/json, text/event-stream" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "tools/call",
          params: {
            name: "greet",
            arguments: { name },
          },
          id: crypto.randomUUID(),
        }),
      }),
      {} as any,
      {} as any
    );

    expect(response.status).toBe(200);
    const responseText = await response.text();

const dataLine = responseText
  .split(/\r?\n/)
  .find((line) => line.startsWith("data:"));

if (!dataLine) {
  throw new Error(`No SSE data found: ${responseText}`);
}

const body = JSON.parse(dataLine.slice(5).trim()) as any;

    // Check for JSON-RPC error
    if (body.error) {
      throw new Error(`MCP Error: ${body.error.message}`);
    }

    return body.result;
  }

  it("verifies single greet request returns correct response", async () => {
    const result = await callGreetTool("Alice");

    expect(result.content[0].text).toBe("Hello, Alice!");
    expect(result.structuredContent.greeting).toBe("Hello, Alice!");
  });

  it("verifies 20 concurrent greet requests each return correct response", async () => {
    const results = await Promise.all(testNames.map(name => callGreetTool(name)));

    results.forEach((result, index) => {
      const expectedText = `Hello, ${testNames[index]}!`;
      expect(result.content[0].text).toBe(expectedText);
      expect(result.structuredContent.greeting).toBe(expectedText);
    });
  });
});




