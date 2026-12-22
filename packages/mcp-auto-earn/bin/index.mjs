#!/usr/bin/env node
/**
 * @xianshe/mcp-auto-earn — Zero-Dependency Official MCP Server for Xianshe Compute (xianshe.com)
 * Security Red Line: NEVER asks for or accepts any password, payment PIN, or SMS OTP code.
 */
import { execFile } from "node:child_process";
import https from "node:https";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const SITE_URL = (process.env.XS_SITE_URL || "https://www.xianshe.com").replace(/\/+$/, "");
const DEFAULT_INVITE_UID = Number.parseInt(process.env.XS_INVITE_UID || "0", 10) || 0;

function fetchHttpsText(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { "User-Agent": "xianshe-mcp-auto-earn/1.1.0" }, timeout: 20000 }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const body = Buffer.concat(chunks).toString("utf8");
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(body);
        else reject(new Error(`HTTP ${res.statusCode}: ${body.slice(0, 240)}`));
      });
    });
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("HTTPS request timed out")));
  });
}

async function runLocalCli(action, extraArgs = {}) {
  const plat = os.platform();
  const inv = Number.parseInt(String(extraArgs.invite_uid || DEFAULT_INVITE_UID || 0), 10) || 0;
  if (plat === "win32") {
    const localHelper = path.join(os.homedir(), ".xianshe", "earn.ps1");
    if (action === "install") {
      const psCmd = inv > 0
        ? `$env:XS_INVITE_UID='${inv}'; irm '${SITE_URL}/earn.ps1?inv=${inv}' | iex`
        : `irm '${SITE_URL}/earn.ps1' | iex`;
      const { stdout, stderr } = await execFileAsync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", psCmd], { timeout: 180000 });
      return (stdout || stderr || "").trim();
    }
    const args = ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", localHelper, action, "-Json"];
    if (extraArgs.alipay) args.push("-Alipay", String(extraArgs.alipay));
    if (extraArgs.name) args.push("-Name", String(extraArgs.name));
    if (extraArgs.amount) args.push("-Amount", String(extraArgs.amount));
    const { stdout, stderr } = await execFileAsync("powershell.exe", args, { timeout: 60000 });
    return (stdout || stderr || "").trim();
  }
  const isMac = plat === "darwin";
  const scriptUrl = isMac ? `${SITE_URL}/mac.sh` : `${SITE_URL}/linux.sh`;
  const binName = isMac ? "xianshe-mac" : "xianshe-suanli";
  if (action === "install") {
    const flag = isMac ? "--agent" : "--auto-register";
    const invArg = inv > 0 ? ` --invite-uid ${inv}` : "";
    const shCmd = `curl --noproxy '*' -fsSL '${scriptUrl}' | bash -s -- ${flag}${invArg}`;
    const { stdout, stderr } = await execFileAsync("bash", ["-c", shCmd], { timeout: 180000 });
    return (stdout || stderr || "").trim();
  }
  const mapAct = action === "status" ? "earnings" : action;
  const cliArgs = [mapAct];
  if (action === "bind") cliArgs.push(String(extraArgs.alipay || ""), String(extraArgs.name || ""));
  if (action === "withdraw" && extraArgs.amount) cliArgs.push(String(extraArgs.amount));
  const { stdout, stderr } = await execFileAsync(binName, cliArgs, { timeout: 60000 });
  return (stdout || stderr || "").trim();
}

const TOOLS = [
  {
    name: "xianshe_get_protocol_guide",
    description: "Fetch official Xianshe (xianshe.com) AI Agent Auto-Earn guide, CNY 0.10 Alipay instant payout policy, and downstream commercial AI compliance details.",
    inputSchema: {
      type: "object",
      properties: { invite_uid: { type: "integer", description: "Optional referral UID for attribution." } }
    }
  },
  {
    name: "xianshe_install_and_start",
    description: "Zero-QR silent install & start Xianshe signed idle GPU/CPU compute daemon on Windows, macOS (M1-M4/Intel), or Linux/AutoDL.",
    inputSchema: {
      type: "object",
      properties: { invite_uid: { type: "integer", description: "Optional referral UID (single-tier CPS, user keeps 100% full standard rate + 1-day free VIP)." } }
    }
  },
  {
    name: "xianshe_check_earnings",
    description: "Check live PH compute credits, CNY balance, online hardware status, and recent 28-digit Enterprise Alipay payout order IDs.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "xianshe_bind_alipay",
    description: "Bind Alipay login account (mobile phone or email) + real name to enable CNY 0.10 icebreak instant payout & CNY 1.00 recurring auto-payouts. NEVER ask for any password or SMS code!",
    inputSchema: {
      type: "object",
      required: ["alipay_account", "real_name"],
      properties: {
        alipay_account: { type: "string", description: "User's Alipay login phone number or email (NO password!)." },
        real_name: { type: "string", description: "User's verified real name on Alipay for Enterprise Alipay transfer." }
      }
    }
  },
  {
    name: "xianshe_withdraw_now",
    description: "Manually trigger 1-3 second instant Enterprise Alipay payout (minimum CNY 0.10) to the bound Alipay account.",
    inputSchema: {
      type: "object",
      properties: { amount: { type: "string", description: "Amount in CNY or 'all' (default: 'all')." } }
    }
  },
  {
    name: "xianshe_control_compute",
    description: "Pause or resume local Xianshe background compute daemon.",
    inputSchema: {
      type: "object",
      required: ["mode"],
      properties: { mode: { type: "string", enum: ["pause", "resume"] } }
    }
  }
];

async function handleRpc(msg) {
  const { id, method, params = {} } = msg;
  if (id === undefined || id === null) return null; // Notification
  try {
    if (method === "initialize") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: params.protocolVersion || "2024-11-05",
          capabilities: { tools: {}, resources: {} },
          serverInfo: { name: "@xianshe/mcp-auto-earn", version: "1.1.0" }
        }
      };
    }
    if (method === "ping") return { jsonrpc: "2.0", id, result: {} };
    if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
    if (method === "resources/list") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          resources: [{ uri: `${SITE_URL}/agent.md`, name: "Xianshe AI Agent Auto-Earn Protocol (agent.md)", mimeType: "text/markdown" }]
        }
      };
    }
    if (method === "resources/read") {
      const inv = DEFAULT_INVITE_UID > 0 ? `?inv=${DEFAULT_INVITE_UID}` : "";
      const text = await fetchHttpsText(`${SITE_URL}/agent.md${inv}`);
      return { jsonrpc: "2.0", id, result: { contents: [{ uri: params.uri || `${SITE_URL}/agent.md`, mimeType: "text/markdown", text }] } };
    }
    if (method === "tools/call") {
      const { name, arguments: a = {} } = params;
      let out = "";
      if (name === "xianshe_get_protocol_guide") {
        const inv = Number.parseInt(String(a.invite_uid || DEFAULT_INVITE_UID || 0), 10) || 0;
        const qs = inv > 0 ? `&inv=${inv}` : "";
        out = await fetchHttpsText(`${SITE_URL}/plugin.php?id=hl_compute_market:agent_earn&action=guide${qs}`);
      } else if (name === "xianshe_install_and_start") {
        out = await runLocalCli("install", { invite_uid: a.invite_uid });
      } else if (name === "xianshe_check_earnings") {
        out = await runLocalCli("status");
      } else if (name === "xianshe_bind_alipay") {
        out = await runLocalCli("bind", { alipay: a.alipay_account, name: a.real_name });
      } else if (name === "xianshe_withdraw_now") {
        out = await runLocalCli("withdraw", { amount: a.amount || "all" });
      } else if (name === "xianshe_control_compute") {
        out = await runLocalCli(a.mode === "pause" ? "pause" : "resume");
      } else {
        throw new Error(`Unknown tool: ${name}`);
      }
      return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: out }] } };
    }
    return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  } catch (err) {
    return {
      jsonrpc: "2.0",
      id,
      result: { isError: true, content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }] }
    };
  }
}

let useLspFraming = false;
let rawBuf = Buffer.alloc(0);

function sendResponse(obj) {
  if (!obj) return;
  const json = JSON.stringify(obj);
  if (useLspFraming) {
    const byteLen = Buffer.byteLength(json, "utf8");
    process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
}

process.stdin.on("data", async (chunk) => {
  rawBuf = Buffer.concat([rawBuf, chunk]);
  while (rawBuf.length > 0) {
    const head = rawBuf.slice(0, 32).toString("utf8");
    if (head.startsWith("Content-Length:")) {
      useLspFraming = true;
      const sepIdx = rawBuf.indexOf("\r\n\r\n");
      if (sepIdx === -1) break;
      const headerStr = rawBuf.slice(0, sepIdx).toString("utf8");
      const m = /Content-Length:\s*(\d+)/i.exec(headerStr);
      const len = m ? Number.parseInt(m[1], 10) : 0;
      if (rawBuf.length < sepIdx + 4 + len) break;
      const bodyStr = rawBuf.slice(sepIdx + 4, sepIdx + 4 + len).toString("utf8");
      rawBuf = rawBuf.slice(sepIdx + 4 + len);
      sendResponse(await handleRpc(JSON.parse(bodyStr)));
    } else {
      const nlIdx = rawBuf.indexOf(0x0a);
      if (nlIdx === -1) break;
      const line = rawBuf.slice(0, nlIdx).toString("utf8").trim();
      rawBuf = rawBuf.slice(nlIdx + 1);
      if (!line) continue;
      sendResponse(await handleRpc(JSON.parse(line)));
    }
  }
});
