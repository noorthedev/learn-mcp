import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
	const server = new McpServer({
		name: "Authless Calculator",
		version: "1.0.0",
	});

	server.registerTool(
		"greet",
		{
                        description: "Greet a person by name.",
			inputSchema: z.object({ name: z.string() }),
			annotations: {
				readOnlyHint: true,
			},
		},
		async ({ name }) => ({
			content: [
				{
					type: "text",
					text: `Hello, ${name}!`,
				},
			],
			structuredContent: {
				greeting: `Hello, ${name}!`,
			},
		}),
	);

	server.registerTool(
		"get_time",
		{
                        description: "Get the current time, optionally for an IANA timezone such as Asia/Karachi. Omit timezone for UTC.",
			inputSchema: z.object({
				timezone: z.string().optional(),
			}),
			annotations: {
				readOnlyHint: true,
			},
		},
		async ({ timezone }) => {
			if (timezone) {
				// Validate the timezone - check if it's a valid IANA timezone
				try {
					const formatter = new Intl.DateTimeFormat("en-US", { timeZone: timezone });
					formatter.format(new Date());

					const now = new Date();
					const timeString = now.toLocaleString("en-US", {
						timeZone: timezone,
						hour12: false,
						year: "numeric",
						month: "2-digit",
						day: "2-digit",
						hour: "2-digit",
						minute: "2-digit",
						second: "2-digit",
					});
					return {
						content: [
							{
								type: "text",
								text: timeString,
							},
						],
						structuredContent: {
							currentTime: timeString,
							timezone: timezone,
						},
					};
				} catch (e) {
					return {
						content: [
							{
								type: "text",
								text: `Error: Invalid timezone "${timezone}". Please use a valid IANA timezone like "Asia/Karachi" or omit for UTC.`,
							},
						],
						structuredContent: {
							error: `Invalid timezone: ${timezone}`,
						},
					};
				}
			} else {
				const timeString = new Date().toISOString();
				return {
					content: [
						{
							type: "text",
							text: timeString,
						},
					],
					structuredContent: {
						currentTime: timeString,
						timezone: "UTC",
					},
				};
			}
		},
	);

	return server;
}

const handler = createMcpHandler(createServer);

export default {
	fetch(request: Request, env: Env, ctx: ExecutionContext) {
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler<Env>;