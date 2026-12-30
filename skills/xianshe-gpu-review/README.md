# Xianshe GPU Review · Per-card worksheet

**Release notes · 30 December 2026** · Xianshe Compute team

[Open the worksheet in English](https://xianshe-gpu-handover.stunningpanel2048.chatgpt.site/review/) · [中文逐卡核对](https://xianshe-gpu-handover.stunningpanel2048.chatgpt.site/review/zh/) · [Read the companion skill](./SKILL.md)

A workstation finishes an inference trial with 1,200 more PH on the PC counter. Which GPU ran a matching task? Two cards in the case do not imply 600 PH each.

This first public browser release compares up to four cards on one computer over one interval. Enter the starting and ending PH readings for each GPU, then indicate whether a task log names that card during the same interval. The page calculates differences and flags gaps or inconsistent totals. It uses your entries and cannot independently verify a log. No account or installation is needed to use the worksheet.

## Reproduce a discrepancy

Choose **Two-card example**. The following readings are invented. Keep the PC increase at **1,200 PH** and GPU A at **600 → 1,800**, with its matching record selected.

| Change just one thing at a time | What you should see | What to check next |
| --- | --- | --- |
| Start with GPU B at 450 → 450. | A is matched. B shows no increase. | Check whether the second task posted late. |
| Clear the matching work log on A. | A still increased by 1,200 PH. The matched amount falls to zero. | Find a task for that card and interval before assigning any PH. |
| Restore A’s check mark, then change B’s end to 525. | The two increases now add up to 1,275 PH. Both positive rows say **Check totals**. | Align the start and end times, units and device labels. |
| Choose **PC total only**. | The 1,200 PH total remains. Neither card can be identified. | Leave the split open until you have per-card readings. |

For an actual trial, choose **Enter my readings** first. PH measures work in the supplied records. The worksheet does not determine a payment, send a task or connect a device. After checking your evidence, use the [model and VRAM lookup](https://www.xianshe.com/en/suanli#estimator) to compare the exact card at the standard tier. Keep a quote separate from recorded work.

## 中文使用说明

**2026 年 12 月 30 日发布**。闲社独显试跑核对工具支持同一台电脑上的一至四张卡。先选「双卡示例」做下面这组练习。示例数字是演示数据。

1. 整机增加 1,200 PH。A 卡从 600 到 1,800，且有同一时段的任务记录。B 卡从 450 到 450。此时只有 A 卡有记录支持。
2. 取消 A 卡的任务勾选。读数增量还在，但缺少能对应到 A 卡的任务，需要继续核对。
3. 重新勾选 A 卡，把 B 卡的结束读数改成 525。两张卡的增量合计 1,275 PH，比整机多 75 PH。出现「总数不符」时，先核对时间、单位和设备标签。
4. 点「只有整机总数」。即便整机增加 1,200 PH，也无法按卡平分或认定两张卡都接到了任务。

正式记录前先选「填写我的读数」。这张表靠手动输入，无法核验日志真伪，也不会读取硬件、接入设备或发起结算。

准备试跑前可以在[闲社显卡测算页](https://www.xianshe.com/suanli#xs-calculator)核对台式机或笔记本型号、独立显存和普通档。请只考虑有明确使用授权、已与客户数据隔离的空闲设备。先扣除恢复、验机和交付缓冲时间。

## Ask about one machine · 咨询一台设备

The [trial inquiry](https://xianshe-gpu-handover.stunningpanel2048.chatgpt.site/review/#trial) prepares a draft in your browser. Review it before sending. Include only the GPU model, dedicated VRAM and usable minutes. Keep account details, customer data and device IDs private.

[试跑咨询](https://xianshe-gpu-handover.stunningpanel2048.chatgpt.site/review/zh/#trial)可以生成邮件草稿，由你核对后自行发送。提供显卡型号、单卡显存和净空闲时长即可。不要附账号、设备编号、客户资料或未经处理的日志。
