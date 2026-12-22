import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverBin = path.join(__dirname, "..", "bin", "index.mjs");

const child = spawn(process.execPath, [serverBin], { stdio: ["pipe", "pipe", "inherit"] });

const responses = new Map();
let buf = "";
child.stdout.setEncoding("utf8");
child.stdout.on("data", (chunk) => {
  buf += chunk;
  let idx;
  while ((idx = buf.indexOf("\n")) !== -1) {
    const line = buf.slice(0, idx).trim();
    buf = buf.slice(idx + 1);
    if (!line) continue;
    const msg = JSON.parse(line);
    if (msg.id !== undefined) responses.set(msg.id, msg);
  }
});

function rpc(id, method, params = {}) {
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  return new Promise((resolve, reject) => {
    const t0 = Date.now();
    const timer = setInterval(() => {
      if (responses.has(id)) {
        clearInterval(timer);
        resolve(responses.get(id));
      } else if (Date.now() - t0 > 15000) {
        clearInterval(timer);
        reject(new Error(`Timeout waiting for RPC id=${id} (${method})`));
      }
    }, 30);
  });
}

try {
  const initRes = await rpc(1, "initialize", { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "smoke-test", version: "1.0.0" } });
  assert.equal(initRes.result.serverInfo.name, "@xianshe/mcp-auto-earn");
  console.log("[PASS] MCP initialize:", initRes.result.serverInfo);

  const toolsRes = await rpc(2, "tools/list");
  assert.equal(toolsRes.result.tools.length, 6);
  console.log("[PASS] MCP tools/list returned 6 tools:", toolsRes.result.tools.map((t) => t.name).join(", "));

  const guideRes = await rpc(3, "tools/call", { name: "xianshe_get_protocol_guide", arguments: { invite_uid: 5936 } });
  assert.ok(!guideRes.result.isError, "guide tool returned error");
  const guideJson = JSON.parse(guideRes.result.content[0].text);
  assert.equal(guideJson.ok, true);
  assert.equal(guideJson.invite_uid, 5936);
  assert.equal(guideJson.docs_markdown, "https://www.xianshe.com/agent.md?inv=5936");
  console.log("[PASS] MCP tools/call xianshe_get_protocol_guide live response verified (invite_uid=5936)!");
} finally {
  child.kill();
}
