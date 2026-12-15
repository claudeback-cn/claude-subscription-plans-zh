# Claude 订阅档位对照（中文）

把 Anthropic 官方分散在定价页和帮助中心里的 Claude 订阅规则，整理成一张带来源和核对日期的表。每月复核一次，官方改价、改档时随时更新。

> 最近核对：2026-12-14。价格为美元、网页订阅价；App Store 和 Google Play 内购价格可能不同。官方说明「Price and plans are subject to change at Anthropic's discretion」，以 [claude.com/pricing](https://claude.com/pricing) 为准。

## 最近的变化

- **2026-10-30 Max 20x 改名 Ultra**（每月 $200）。原 Max 20x 用户自动转为 Ultra，价格不变。现在的 Max 只有一档（每月 $100，原 Max 5x）。Ultra 验证过的账号没有 5 小时限制，只有每周上限（Pro 的 10 倍）。来源：[Ultra plan](https://claude.com/changelog/ultra-plan)、[What is the Ultra plan](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)
- **2026-10-07 Max、Ultra（当时叫 Max 20x）、Team 开始每月附带 API 额度**：Max $100、Ultra $200、Team 每个标准席位 $20、每个高级席位 $100，全队合并计算，每月最多 $500。来源：[Monthly API credits](https://claude.com/changelog/monthly-api-credits-max-team)
- **Fable 的额度规则**：Max、Ultra、Team 高级席位用 Fable 最多占周额度的一半，和其他模型从同一份周额度里扣，不是额外多给；Pro 和 Team 标准席位用 Fable 从一开始就走用量积分。来源：[Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)
- **2026-12-08 Sonnet 4.6 退出 Free、Pro、Max、Ultra 的模型选择器**，Claude Code、Team、Enterprise 和 API 不受影响。来源：[Sonnet 4.6 leaves the model selector](https://claude.com/changelog/claude-sonnet-4-6-leaves-the-model-selector)

## 档位总表

| | Free | Pro | Max | Ultra | Team 标准席位 | Team 高级席位 |
| --- | --- | --- | --- | --- | --- | --- |
| 价格 | $0 | 月付 $20；年付 $200（合 $17/月） | $100/月，只有月付 | $200/月，只有月付 | 年付 $20/人/月，月付 $25 | 年付 $100/人/月，月付 $125 |
| 5 小时窗口额度 | 有限 | 1 倍（基准） | 5 倍 | 验证账号无此限制 | 1.25 倍 | 6.25 倍 |
| 每周额度 | 有限 | 1 倍 | 5 倍 | 10 倍 | 未公布倍数 | 未公布倍数 |
| Claude Code | 无 | 有 | 有 | 有 | 有 | 有 |
| Opus | 无 | 有 | 有 | 有 | 有 | 有 |
| Sonnet、Haiku | 有 | 有 | 有 | 有 | 有 | 有 |
| Fable | 无 | 走用量积分 | 最多占周额度一半 | 最多占周额度一半 | 走用量积分 | 最多占周额度一半 |
| Projects | 最多 5 个 | 有 | 有 | 有 | 有 | 有 |
| Research | 无 | 有 | 有 | 有 | 有 | 有 |
| 每月附带 API 额度 | 无 | 无 | $100 | $200 | 每席 $20 | 每席 $100 |

Team：2～150 人，两种席位可混搭，额度按成员计算；附带的 API 额度全队合并，每月最多 $500。Enterprise：$20/席位/月 + 用量费，年付，至少 20 席。

来源：[claude.com/pricing](https://claude.com/pricing)、[Pro](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan)、[Max](https://support.claude.com/en/articles/11049741-what-is-the-max-plan)、[Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)、[Team](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)。

## 额度怎么计算

- 付费档两层上限：**5 小时窗口**（从发出第一条消息开始计时，5 小时后整额恢复）和**每周上限**（账号固定时间重置，在 Settings > Usage 查看）。
- 官方不公布具体条数或 token 数，消耗取决于模型、对话长度和文件大小。
- Claude Code 和 claude.ai 共用同一份额度。
- 额度用完：等重置、升档，或开**用量积分**（usage credits），按 API 标准价格继续计费，可设每月上限，不退款。
- Fable：Max、Ultra、Team 高级席位最多用周额度的 50%，和其他模型共用同一份周额度，用到一半后可以开用量积分继续或换模型；Pro 和 Team 标准席位用 Fable 直接走用量积分。
- Max/Ultra 附带的 API 额度**不能**用在 Claude Code 和 Claude 应用里，也不能抵用量积分。

来源：[How do usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)、[Manage usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)、[Use Claude Code with your Pro, Max or Ultra plan](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan)、[Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)。

## Claude Code 里的额度提示

| 提示 | 意思 | 怎么办 |
| --- | --- | --- |
| You've hit your session limit · resets 3:45pm | 5 小时窗口用完 | 等到提示时间；换模型无效 |
| You've hit your weekly limit · resets Mon 12:00am | 本周额度用完 | 等每周重置，或开用量积分 |
| You've hit your Opus limit / Sonnet limit | 只是该系列到上限 | `/model` 换到别的系列 |

查看用量：Claude Code 里 `/usage`；买用量积分：`/usage-credits`。来源：[Claude Code errors](https://code.claude.com/docs/en/errors)。

## API 价格（对照用）

美元 / 百万 token：Opus 5.5 输入 $4、输出 $20；Sonnet 5.5 输入 $2、输出 $10；Haiku 5.5（提示 10 万 token 以内）输入 $0.10、输出 $0.50；Fable 5.2 输入 $8、输出 $40。Batch API 五折。来源：[Pricing](https://platform.claude.com/docs/en/about-claude/pricing)。

## 更详细的说明

按用法怎么选档、订阅和 API 怎么算账、取消和退款流程，中文说明见 [claudeback.cn/claude/plans](https://claudeback.cn/claude/plans)；官方每次改档、改价、改额度按日期列在 [claudeback.cn/claude/changelog](https://claudeback.cn/claude/changelog)（变更记录）。

想用人民币买 Claude Pro / Max、不知道怎么开通的，看 [Claude Pro / Max 订阅、代充还是成品号？人民币购买和开通指南](https://github.com/claudeback-cn/Claude-Pro-Max-Subscription-CN)。

## 更新记录

见 [CHANGELOG.md](CHANGELOG.md)。发现过时或错误，欢迎提 Issue 并附官方链接。

---

本仓库为第三方整理，与 Anthropic 无隶属关系。内容采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。
# Claude 订阅档位对照（中文）

把 Anthropic 官方分散在定价页和帮助中心里的 Claude 订阅规则，整理成一张带来源和核对日期的表。每月复核一次，官方改价、改档时随时更新。

> 最近核对：2026-12-14。价格为美元、网页订阅价；App Store 和 Google Play 内购价格可能不同。官方说明「Price and plans are subject to change at Anthropic's discretion」，以 [claude.com/pricing](https://claude.com/pricing) 为准。

## 最近的变化

- **2026-10-30 Max 20x 改名 Ultra**（每月 $200）。原 Max 20x 用户自动转为 Ultra，价格不变。现在的 Max 只有一档（每月 $100，原 Max 5x）。Ultra 验证过的账号没有 5 小时限制，只有每周上限（Pro 的 10 倍）。来源：[Ultra plan](https://claude.com/changelog/ultra-plan)、[What is the Ultra plan](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)
- **2026-10-07 Max、Ultra（当时叫 Max 20x）、Team 开始每月附带 API 额度**：Max $100、Ultra $200、Team 每个标准席位 $20、每个高级席位 $100，全队合并计算，每月最多 $500。来源：[Monthly API credits](https://claude.com/changelog/monthly-api-credits-max-team)
- **Fable 的额度规则**：Max、Ultra、Team 高级席位用 Fable 最多占周额度的一半，和其他模型从同一份周额度里扣，不是额外多给；Pro 和 Team 标准席位用 Fable 从一开始就走用量积分。来源：[Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)
- **2026-12-08 Sonnet 4.6 退出 Free、Pro、Max、Ultra 的模型选择器**，Claude Code、Team、Enterprise 和 API 不受影响。来源：[Sonnet 4.6 leaves the model selector](https://claude.com/changelog/claude-sonnet-4-6-leaves-the-model-selector)

## 档位总表

| | Free | Pro | Max | Ultra | Team 标准席位 | Team 高级席位 |
| --- | --- | --- | --- | --- | --- | --- |
| 价格 | $0 | 月付 $20；年付 $200（合 $17/月） | $100/月，只有月付 | $200/月，只有月付 | 年付 $20/人/月，月付 $25 | 年付 $100/人/月，月付 $125 |
| 5 小时窗口额度 | 有限 | 1 倍（基准） | 5 倍 | 验证账号无此限制 | 1.25 倍 | 6.25 倍 |
| 每周额度 | 有限 | 1 倍 | 5 倍 | 10 倍 | 未公布倍数 | 未公布倍数 |
| Claude Code | 无 | 有 | 有 | 有 | 有 | 有 |
| Opus | 无 | 有 | 有 | 有 | 有 | 有 |
| Sonnet、Haiku | 有 | 有 | 有 | 有 | 有 | 有 |
| Fable | 无 | 走用量积分 | 最多占周额度一半 | 最多占周额度一半 | 走用量积分 | 最多占周额度一半 |
| Projects | 最多 5 个 | 有 | 有 | 有 | 有 | 有 |
| Research | 无 | 有 | 有 | 有 | 有 | 有 |
| 每月附带 API 额度 | 无 | 无 | $100 | $200 | 每席 $20 | 每席 $100 |

Team：2～150 人，两种席位可混搭，额度按成员计算；附带的 API 额度全队合并，每月最多 $500。Enterprise：$20/席位/月 + 用量费，年付，至少 20 席。

来源：[claude.com/pricing](https://claude.com/pricing)、[Pro](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan)、[Max](https://support.claude.com/en/articles/11049741-what-is-the-max-plan)、[Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)、[Team](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)。

## 额度怎么计算

- 付费档两层上限：**5 小时窗口**（从发出第一条消息开始计时，5 小时后整额恢复）和**每周上限**（账号固定时间重置，在 Settings > Usage 查看）。
- 官方不公布具体条数或 token 数，消耗取决于模型、对话长度和文件大小。
- Claude Code 和 claude.ai 共用同一份额度。
- 额度用完：等重置、升档，或开**用量积分**（usage credits），按 API 标准价格继续计费，可设每月上限，不退款。
- Fable：Max、Ultra、Team 高级席位最多用周额度的 50%，和其他模型共用同一份周额度，用到一半后可以开用量积分继续或换模型；Pro 和 Team 标准席位用 Fable 直接走用量积分。
- Max/Ultra 附带的 API 额度**不能**用在 Claude Code 和 Claude 应用里，也不能抵用量积分。

来源：[How do usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)、[Manage usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)、[Use Claude Code with your Pro, Max or Ultra plan](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan)、[Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)。

## Claude Code 里的额度提示

| 提示 | 意思 | 怎么办 |
| --- | --- | --- |
| You've hit your session limit · resets 3:45pm | 5 小时窗口用完 | 等到提示时间；换模型无效 |
| You've hit your weekly limit · resets Mon 12:00am | 本周额度用完 | 等每周重置，或开用量积分 |
| You've hit your Opus limit / Sonnet limit | 只是该系列到上限 | `/model` 换到别的系列 |

查看用量：Claude Code 里 `/usage`；买用量积分：`/usage-credits`。来源：[Claude Code errors](https://code.claude.com/docs/en/errors)。

## API 价格（对照用）

美元 / 百万 token：Opus 5.5 输入 $4、输出 $20；Sonnet 5.5 输入 $2、输出 $10；Haiku 5.5（提示 10 万 token 以内）输入 $0.10、输出 $0.50；Fable 5.2 输入 $8、输出 $40。Batch API 五折。来源：[Pricing](https://platform.claude.com/docs/en/about-claude/pricing)。

## 更详细的说明

按用法怎么选档、订阅和 API 怎么算账、取消和退款流程，中文说明见 [claudeback.cn/claude/plans](https://claudeback.cn/claude/plans)；官方每次改档、改价、改额度按日期列在 [claudeback.cn/claude/changelog](https://claudeback.cn/claude/changelog)（变更记录）。

想用人民币买 Claude Pro / Max、不知道怎么开通的，看 [Claude Pro / Max 订阅、代充还是成品号？人民币购买和开通指南](https://github.com/pprain/Claude-Pro-Max-Subscription-CN)。

## 更新记录

见 [CHANGELOG.md](CHANGELOG.md)。发现过时或错误，欢迎提 Issue 并附官方链接。

---

本仓库为第三方整理，与 Anthropic 无隶属关系。内容采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。
