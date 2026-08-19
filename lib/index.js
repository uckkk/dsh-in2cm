import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "英寸转厘米";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "in2cm",
    description: "英寸 → 厘米。",
    parameters: {"value":{"type":"number","required":true,"description":"value"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: Math.round(a.value * 2.54 * 1e6) / 1e6 }))(args),
  }));
}

export { apply, inject, name };
