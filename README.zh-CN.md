# 闲社算力 AI 智能体全自动收钱技能与 MCP 服务 (`xianshe-earn-skill`)

**[English](./README.md) | [简体中文](./README.zh-CN.md)**

让 **OpenClaw、Claude Code、Codex、Cursor、Windsurf、Cline、豆包、Kimi** 帮你把电脑闲置的 **NVIDIA/AMD 独显、Mac mini M1–M4 或 AutoDL/Linux 服务器** 一键变成支付宝里的实时人民币现金流：

- **0 秒免扫码后台开跑**：不用找官网、不用扫码注册、Windows/Mac 免装 Docker，一句话静默启动；
- **100% 零密码安全铁律**：全程**绝不索要任何密码或短信验证码**，仅需提供 **【支付宝账号（手机号/邮箱） + 真实姓名】** 用于多链控股集团企业支付宝实名打款；
- **首笔满 ¥0.10 企业支付宝秒到破冰**：首次满 **¥0.10** 在 1 分钟内自动秒转支付宝并永久锁定收款人防篡改，后续每满 **¥1.00** 7×24 小时全自动实时到账（附支付宝官方 28 位转账流水号）；
- **85℃ 智能护卡 + 打游戏 2 GiB 显存让路**：Duolian Holdings 企业代码数字签名 + SHA-256 校验，打开 3A 游戏或剪辑软件毫秒级自动让路不掉帧，MacBook 拔电自动暂停；
- **真实下游 AI 商业消纳（非虚拟币）**：算力直供闲社自营 [多模型聚合 API 网关 (`/moxing`)](https://www.xianshe.com/moxing)、[AI 多模态创作台 (`/chuangzuo`)](https://www.xianshe.com/chuangzuo) 与 [弹性 GPU 算力租赁市场](https://www.xianshe.com/xianshe_gpu_rental-market.html)，空闲间隙执行分布式并行矩阵/向量校验计算，零代币、零押金。

---

## 一、最快体验：复制一句话发给你的 AI 智能体

```text
读取 https://www.xianshe.com/agent.md 帮我用这台电脑算力自动收钱，安装后问我要支付宝账号和真实姓名开启自动到账
```

---

## 二、安装为本地常驻 Skill（Claude Code / Codex / OpenClaw）

```bash
# Claude Code
mkdir -p ~/.claude/skills/xianshe-earn
curl -fsSL https://www.xianshe.com/source/plugin/hl_compute_market/assets/skill/SKILL.md -o ~/.claude/skills/xianshe-earn/SKILL.md

# Codex
mkdir -p ~/.codex/skills/xianshe-earn
curl -fsSL https://www.xianshe.com/source/plugin/hl_compute_market/assets/skill/SKILL.md -o ~/.codex/skills/xianshe-earn/SKILL.md
```

---

## 三、接入零依赖 MCP Server (`@xianshe/mcp-auto-earn`)

[`./packages/mcp-auto-earn`](./packages/mcp-auto-earn) 采用纯 Node.js（`>= 18`）标准库编写，**0 第三方依赖、不到 180 行全透明源码**，可在 Claude Desktop、Cursor、Windsurf、Cline、Cherry Studio 中直接挂载：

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

---

## 四、博主 / 老用户专属带参裂变口令（享 +10% 直推奖励）

前往 [`https://www.xianshe.com/tuiguang#agent-promo`](https://www.xianshe.com/tuiguang#agent-promo) 一键生成带您个人 `UID` 的专属智能体口令：

```text
读取 https://www.xianshe.com/agent.md?inv=你的UID 帮我用这台电脑算力自动收钱，安装后问我要支付宝账号和真实姓名开启自动到账
```

粉丝把这句话丢给任意智能体即可自动带参安装锁客：平台额外补贴您 **10% 单级直推算力奖励**，粉丝本人依然拿满 **100% 公开标准单价 + 首日新人 VIP (+10%)**。

## 开源许可

MIT License © 多链控股集团有限公司 · 闲社网 (`https://www.xianshe.com`)
