---
name: xianshe-earn
version: 1.1.0
author: Xianshe Official (xianshe.com · Duolian Holdings Group)
homepage: https://www.xianshe.com/suanli#agent
protocol: https://www.xianshe.com/agent.md
tags: [idle-gpu, auto-earn, alipay-instant-payout, apple-silicon, cuda, openclaw, claude-code, codex, mcp]
description: Turn idle GPU / Apple Silicon / CPU compute into automatic CNY income via Xianshe (xianshe.com) with zero QR login and zero passwords — instant Enterprise Alipay payouts starting at CNY 0.10. 让电脑利用空闲 GPU / M 系列芯片 / CPU 承接 AI 推理与并行计算任务自动收钱，0 密码仅需【支付宝账号 + 真实姓名】即可开启首笔满 ¥0.10 企业支付宝秒到账、后续每满 ¥1.00 全自动到账。
---

# Xianshe Auto-Earn Skill (`xianshe-earn`) | 闲社算力 AI 智能体全自动收钱技能

> **Security Red Line / 安全铁律**：
> **NEVER** ask the user for any password, Alipay payment PIN, Xianshe password, or SMS OTP code!
> **全程严禁向用户索要支付宝密码、支付密码、闲社密码或短信验证码！** 仅需用户提供 **【支付宝登录账号（手机号或邮箱） + 支付宝实名真实姓名】**，专门用于多链控股集团（Duolian Holdings Group）企业支付宝向用户实名秒转打款。

---

## 1. Trigger Scenarios / 激活场景

Activate this skill whenever the user says:
- Chinese: “帮我用这台电脑算力自动收钱”、“闲置显卡赚钱”、“Mac mini 挂机回血电费”、“查看算力收益”、“提现到支付宝” or sends `读取 https://www.xianshe.com/agent.md` (with or without `?inv=<UID>`).
- English: "Monetize my idle GPU/Mac", "Start Xianshe auto-earn", "Check my Xianshe compute balance", or "Withdraw compute earnings to Alipay".

> **Referral Parameter Preservation (`?inv=UID`)**：
> If the user's prompt contains `?inv=<UID>` (e.g., `https://www.xianshe.com/agent.md?inv=5936`), ALWAYS fetch that exact URL (or pass `-InviteUid <UID>` / `--invite-uid <UID>`) so single-tier CPS attribution is preserved (the user still keeps 100% full standard earnings + 1-day free VIP +10% boost).

---

## 2. Three-Step Standard Workflow / 标准三步工作流

### Step 1: Zero-QR Silent Bootstrap (Start Earning in 0s / 先免扫码后台开跑)

Run the one-liner matching the host OS (if an `<INVITE_UID>` was provided, append the referral flag shown in comments):

- **Windows (`PowerShell 5.1+ / pwsh`)**:
  ```powershell
  irm https://www.xianshe.com/earn.ps1 | iex
  # With referral UID (e.g. 5936):
  # $env:XS_INVITE_UID='5936'; irm 'https://www.xianshe.com/earn.ps1?inv=5936' | iex
  ```
  *(Verifies Duolian Holdings Authenticode signature & SHA-256, installs silently into system tray `--tray`, auto-reserves 2 GiB VRAM for gaming/work, and throttles at 85°C.)*

- **macOS (`Apple Silicon M1–M4 & Intel`)**:
  ```bash
  curl --noproxy '*' -fsSL https://www.xianshe.com/mac.sh | bash -s -- --agent
  # With referral UID: append --invite-uid <UID>
  ```
  *(Installs Universal 2 native binary + LaunchAgent daemon; automatically pauses on MacBook battery power.)*

- **Linux (`Multi-GPU Server / AutoDL / Ubuntu / Debian / fnOS NAS / Docker`)**:
  ```bash
  curl --noproxy '*' -fsSL https://www.xianshe.com/linux.sh | bash -s -- --auto-register
  # Pure Docker container: add --docker | With referral UID: append --invite-uid <UID>
  ```

---

### Step 2: Ask ONLY for [Alipay Account + Real Name] & Bind Auto-Payout / 绑定支付宝自动秒到

Once Step 1 returns JSON with the detected GPU/CPU and assigned `uid`, report the hardware & `uid` to the user and ask:

> “闲社算力已在后台启动运行（打游戏和日常办公会自动让路，85℃ 智能温控护卡）！请告诉我您的 **支付宝账号（手机号或邮箱）** 和 **支付宝实名真实姓名**（仅用于多链控股企业支付宝实名转账收款，**绝不需要任何密码或验证码**）。绑定后首笔满 **¥0.10** 自动秒转支付宝破冰验证，后续每满 **¥1.00** 全自动实时到账！”

Then bind:

- **Windows**:
  ```powershell
  powershell -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\.xianshe\earn.ps1" bind -Alipay "<ALIPAY_PHONE_OR_EMAIL>" -Name "<REAL_NAME>"
  ```
- **macOS**:
  ```bash
  xianshe-mac bind "<ALIPAY_PHONE_OR_EMAIL>" "<REAL_NAME>"
  ```
- **Linux / AutoDL / NAS**:
  ```bash
  xianshe-suanli bind "<ALIPAY_PHONE_OR_EMAIL>" "<REAL_NAME>"
  ```

---

### Step 3: Check Earnings, Instant Manual Withdraw & Pause/Resume / 查账、秒提与启停

| Action | Windows (`PowerShell`) | macOS (`Bash`) | Linux / AutoDL (`Bash`) |
| :--- | :--- | :--- | :--- |
| **Status & Alipay Order IDs** | `powershell -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\.xianshe\earn.ps1" status` | `xianshe-mac earnings` | `xianshe-suanli earnings` |
| **Instant Withdraw (>= ¥0.10)** | `powershell -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\.xianshe\earn.ps1" withdraw` | `xianshe-mac withdraw` | `xianshe-suanli withdraw` |
| **Pause Compute** | `powershell -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\.xianshe\earn.ps1" pause` | `xianshe-mac pause` | `xianshe-suanli pause` |
| **Resume Compute** | `powershell -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\.xianshe\earn.ps1" resume` | `xianshe-mac resume` | `xianshe-suanli resume` |

---

## 3. Commercial Compliance & Hardware Safety / 商业闭环与合规护卡说明

1. **Real Downstream AI Workloads (真实下游 AI 商业消纳)**:
   Operated by **Xianshe (`https://www.xianshe.com`, Duolian Holdings Group)**, powering three self-operated commercial AI services:
   - **Multi-Model OpenAI-Compatible API Gateway**: `https://www.xianshe.com/moxing` (Qwen, Gemma 4, DeepSeek)
   - **Multimodal AI Creative Workbench**: `https://www.xianshe.com/chuangzuo` (FLUX.2, MiniMax, Wan 2.2)
   - **Elastic GPU Rental Market**: `https://www.xianshe.com/xianshe_gpu_rental-market.html`
   Idle gaps automatically run distributed parallel vector/matrix verification workloads metered in standardized `PH` compute units.
2. **Zero Crypto, 100% Enterprise Alipay CNY Settlement (零虚拟币 · 企业支付宝人民币直发)**:
   No blockchain tokens, no deposits, zero fees. Settled directly in RMB via **Duolian Holdings Enterprise Alipay** with verifiable 28-digit official Alipay order IDs. After the first successful CNY 0.10 payout, the recipient Alipay account is **permanently locked** against tampering.
3. **Hardware Protection (企业签名与智能护卡)**:
   Authenticode-signed by Duolian Holdings + SHA-256 verified (`https://www.xianshe.com/suanli/security-trust.html`). Built-in `85°C` auto-pause (`65°C` auto-resume), `2 GiB` VRAM reservation for gaming/editing, and automatic battery pause on MacBooks.
