# `@xianshe/mcp-auto-earn`

Zero-dependency official Model Context Protocol (MCP) server for **[Xianshe Compute (`xianshe.com`)](https://www.xianshe.com/suanli#agent)** — turn idle NVIDIA/AMD GPUs, Apple Silicon (M1–M4), and Linux/AutoDL servers into automatic RMB (`CNY`) payouts via Duolian Holdings Enterprise Alipay.

## Highlights

- **Zero external npm dependencies**: Pure Node.js (`>= 18`) standard library (`node:https`, `node:child_process`, `node:os`), <190 lines of 100% auditable source code.
- **Zero-Password Safety**: Never asks for or accepts passwords, PINs, or SMS OTP codes — only Alipay login phone/email + real name for receiving Enterprise Alipay payouts.
- **Instant CNY 0.10 Verification**: First auto-payout triggers at **¥0.10 CNY** and permanently locks the recipient identity; subsequent auto-payouts trigger every **¥1.00 CNY**.

## MCP Configuration

```json
{
  "mcpServers": {
    "xianshe-auto-earn": {
      "command": "npx",
      "args": ["-y", "@xianshe/mcp-auto-earn"]
    }
  }
}
```

## Smoke Test

```bash
npm test
```
