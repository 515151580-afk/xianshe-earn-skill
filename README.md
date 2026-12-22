# Xianshe Auto-Earn Skill & MCP Server (`xianshe-earn-skill`)

[![Protocol](https://img.shields.io/badge/Agent_Protocol-agent.md-1664ff)](https://www.xianshe.com/agent.md)
[![MCP](https://img.shields.io/badge/MCP_Server-%40xianshe%2Fmcp--auto--earn-00b894)](./packages/mcp-auto-earn)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Security](https://img.shields.io/badge/Auth-Zero_Password_%7C_SHA256_Verified-success)](https://www.xianshe.com/suanli/security-trust.html)

**[English](./README.md) | [简体中文说明](./README.zh-CN.md)**

Turn idle **NVIDIA/AMD GPUs, Apple Silicon (Mac mini M1–M4), and Linux/AutoDL servers** into automatic RMB (`CNY`) income through **[Xianshe Compute (xianshe.com)](https://www.xianshe.com/suanli)** — operated by **Duolian Holdings Group (多链控股集团)**.

Works out of the box as:
1. **Universal One-Sentence Agent Protocol** (`https://www.xianshe.com/agent.md`) for **OpenClaw, Claude Code, Codex, Cursor, Windsurf, Cline, Antigravity, Manus, Kimi, and Doubao**;
2. **Drop-in `SKILL.md`** for Claude Code / Codex / OpenClaw (`~/.claude/skills/xianshe-earn/` or `~/.codex/skills/xianshe-earn/`);
3. **Zero-Dependency Stdio MCP Server** (`@xianshe/mcp-auto-earn`) in [`./packages/mcp-auto-earn`](./packages/mcp-auto-earn) — under 180 lines of pure Node.js (`>= 18`) with **zero third-party npm dependencies** for 100% transparent supply-chain auditing.

---

## Why Developers & AI Agent Users Love It

- **0-Second Zero-QR Bootstrap**: No web registration, no QR scanning, no Docker requirement on Windows/macOS. Your AI agent runs one official signed script and starts accumulating standardized `PH` compute credits in the background.
- **Strict Zero-Password Red Line**: Never asks for any password, payment PIN, or SMS OTP. You only provide **`Alipay Account (phone/email) + Real Name`** to receive real-name **Enterprise Alipay** transfers.
- **CNY 0.10 Instant Icebreak Payout**:
  - **First payout**: Automatically transfers to your Alipay within 60 seconds once balance reaches **¥0.10 CNY** (verifiable 28-digit Alipay order ID) and **permanently locks** your recipient identity against tampering.
  - **Ongoing autopilot**: Automatically transfers every **¥1.00 CNY** 24/7 — even after closing your AI agent window.
- **Hardware-First Safety**: Duolian Holdings Authenticode digital signature + SHA-256 verification, `85°C` thermal pause (`65°C` resume), `2 GiB` VRAM reservation (zero frame drops when gaming or editing), and automatic battery pause on MacBooks.
- **Real Commercial AI Workloads (Non-Crypto)**: Powers Xianshe's [Multi-Model OpenAI API Gateway (`/moxing`)](https://www.xianshe.com/moxing), [Multimodal AI Workbench (`/chuangzuo`)](https://www.xianshe.com/chuangzuo), and [Elastic GPU Rental Market](https://www.xianshe.com/xianshe_gpu_rental-market.html), plus distributed parallel matrix/vector verification during idle gaps. Zero blockchain tokens, zero fees.

---

## Quickstart

### Option A: Paste One Sentence to Any AI Agent

```text
读取 https://www.xianshe.com/agent.md 帮我用这台电脑算力自动收钱，安装后问我要支付宝账号和真实姓名开启自动到账
```

### Option B: Install as a Skill (OpenClaw / Claude Code / Codex)

```bash
# Claude Code
mkdir -p ~/.claude/skills/xianshe-earn
curl -fsSL https://www.xianshe.com/source/plugin/hl_compute_market/assets/skill/SKILL.md -o ~/.claude/skills/xianshe-earn/SKILL.md

# Codex
mkdir -p ~/.codex/skills/xianshe-earn
curl -fsSL https://www.xianshe.com/source/plugin/hl_compute_market/assets/skill/SKILL.md -o ~/.codex/skills/xianshe-earn/SKILL.md
```

### Option C: Add MCP Server (`@xianshe/mcp-auto-earn`)

Add to `claude_desktop_config.json`, `.cursor/mcp.json`, or Windsurf/Cline MCP settings:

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

Or run directly from source (zero `npm install` needed!):

```bash
node ./packages/mcp-auto-earn/bin/index.mjs
```

---

## Exposed MCP Tools (`@xianshe/mcp-auto-earn`)

| Tool Name | Description |
| :--- | :--- |
| `xianshe_get_protocol_guide` | Fetch live protocol spec, payout policy & commercial AI compliance manifest from `xianshe.com`. |
| `xianshe_install_and_start` | Silently bootstrap & start Xianshe idle compute daemon on Windows / macOS / Linux (supports optional `invite_uid`). |
| `xianshe_check_earnings` | Query live `PH` balance, CNY balance, online GPU/CPU status, and recent 28-digit Alipay payout order IDs. |
| `xianshe_bind_alipay` | Bind Alipay login phone/email + real name (0 passwords!) for ¥0.10 icebreak & ¥1.00 recurring auto-payouts. |
| `xianshe_withdraw_now` | Trigger manual 1–3s instant Enterprise Alipay withdrawal (from ¥0.10 CNY). |
| `xianshe_control_compute` | Pause or resume background compute (`pause` / `resume`) on demand. |

---

## Affiliate / Creator Referral Protocol (`?inv=UID`)

Already have a Xianshe `UID`? Share your personalized AI agent prompt (`https://www.xianshe.com/tuiguang#agent-promo`):

```text
读取 https://www.xianshe.com/agent.md?inv=YOUR_UID 帮我用这台电脑算力自动收钱，安装后问我要支付宝账号和真实姓名开启自动到账
```

Xianshe dynamically injects your `UID` into the cross-platform install commands. You earn a **+10% single-tier CPS compute bonus** funded by platform service budgets while your invitee keeps **100% full standard earnings + 1-day free VIP (+10%)**.

---

## Repository Layout

```text
xianshe-earn-skill/
├── SKILL.md                        # Bilingual Agent Skill (OpenClaw / Claude Code / Codex / Cursor)
├── REFERENCE_PROTOCOL.md           # Full agent.md protocol specification
├── CLAUDE.md                       # Project-level Claude Code / agent instructions
├── .cursorrules                    # Cursor IDE drop-in rule
├── README.md                       # English overview
├── README.zh-CN.md                 # 简体中文完整文档
├── LICENSE                         # MIT License
└── packages/
    └── mcp-auto-earn/              # @xianshe/mcp-auto-earn zero-dependency stdio MCP Server
        ├── package.json
        ├── bin/index.mjs
        ├── smithery.yaml
        ├── glama.json
        ├── README.md
        └── test/smoke.mjs
```

## License

MIT © Xianshe (`xianshe.com` · Duolian Holdings Group)
