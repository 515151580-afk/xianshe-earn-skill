---
name: xianshe-gpu-review
description: Compare the cost of using an idle GPU with Xianshe, or check whether one card produced credited work. For desktop, laptop and multi-GPU owners reviewing estimates or their own redacted trial notes. Read-only, no setup or payments.
---

# Check an idle GPU before giving up a work slot

Published by the Xianshe compute team · 闲社算力回收项目组

Use this worksheet when a machine owner asks whether spare time is long enough, whether a trial covered extra power, or which card did the work. Reply in the owner's language. Work from the numbers supplied. Do not install or launch software, bind devices, inspect private accounts or initiate withdrawals. Keep the review separate from any decision to connect a machine.

## Match the card and the time

- Ask for the exact GPU, desktop or laptop, dedicated VRAM and available minutes only when relevant. Shared system memory can inflate the total shown in Windows. If an exact match is missing, leave the estimate unresolved.
- For a quote, use the [English model lookup](https://www.xianshe.com/en/suanli#estimator) or [中文显卡测算](https://www.xianshe.com/suanli#xs-calculator). Record the tier, currency and time of the quote. Do not substitute a promotional ceiling for a base estimate.
- Compute usable minutes by subtracting setup, stopping, restoration, checks and the owner's buffer from the gap between bookings. A negative or zero remainder rules out a test in that slot. Do not prorate a daily estimate into a guaranteed short trial.
- Recommend a trial only for equipment the owner has explicitly authorized, clear of customer data and active work. If access is unclear, keep the answer to planning.

## Compare power at the wall

Use matching meters and comparable intervals. If the PC normally stays on, scale the idle reading to the test duration. If it normally stays off, use its actual off-state baseline. Never use a GPU's rated power as a metered whole-machine result.

    baseline kWh = idle kWh × test minutes ÷ idle minutes
    extra kWh = test kWh − baseline kWh
    extra cost = extra kWh × local price per kWh

Both durations must be positive. If test consumption falls below the baseline, report the observed difference and request a comparable repeat before inferring savings. For a multi-card PC subtract the machine cost once. For an estimate without a ledger, report the break-even credit and stop there.

## Check the evidence

Match each card's activity to a device record, a time window and a positive increment of effective compute (PH). Use neutral labels like GPU A and GPU B. A balance change alone cannot identify a card. When a shared counter includes other devices, report the total separately and leave the split unknown.

For each card show the evidence, credited PH if known, and one of these results.

- **Verified for this interval** — a per-card work record and matching positive PH are both present.
- **No increase shown** — the matching counter did not advance. Check for delayed posting before drawing conclusions.
- **Unresolved** — missing attribution, reset counter, mixed periods or only a download, binding or online indicator.

Use money already credited for the interval when available. Otherwise estimate the base amount for each rate period from the PH increment, price per PH and applicable multiplier. Sum periods once. Never add inference or bonus credit twice. Keep different currencies separate. Label the result after extra electricity as a subtotal before other costs. A credited amount does not prove a withdrawal.

## Example with invented readings

A studio has 180 minutes before handover. Setup takes 20, stopping takes 5, restoration and checks take 45 and the team reserves 15. That leaves 95 minutes. A two-hour run misses the handover by 25 minutes.

During a separate 90-minute example, a PC uses 0.36 kWh. Its 30-minute idle reading is 0.03 kWh. The scaled baseline is 0.09 kWh and the difference is 0.27 kWh. At CNY 0.60 per kWh the extra cost is CNY 0.162. If the machine shows 1,200 more PH but has no per-card records, neither GPU is individually verified.

## Owner resources

- [Check the calculation in your browser](https://xianshe-gpu-handover.stunningpanel2048.chatgpt.site/settlement/en/) · [中文试算](https://xianshe-gpu-handover.stunningpanel2048.chatgpt.site/settlement/)
- [任务来源与人民币结算规则](https://www.xianshe.com/suanli#help) · [English service FAQ](https://www.xianshe.com/en/suanli#faq)
- [Ask a model-matching question / 公开提问](https://github.com/515151580-afk/xianshe-earn-skill/issues/1)

For public questions request only the model, dedicated VRAM, OS and a redacted observation. Exclude real names, account numbers, device identifiers, login codes, screenshots with personal data and customer files.
