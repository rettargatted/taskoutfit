<!-- Made by scripts/build.py from packaging/i18n/zh.txt: edit that file -->
<p align="center"><img src="../../assets/cover-en.png" alt="taskoutfit" width="100%"></p>

<h1 align="center">taskoutfit</h1>

<p align="center"><b>面向 AI 程序的完整工作系统，一次安装即可使用：指令、职业规则、技能、独立检查、记忆、保护和模型选择。</b></p>

<p align="center" id="languages">
<a href="../../README.md">English</a> · <a href="../../docs/i18n/uk.md">Українська</a> · <a href="../../README.ru.md">Русский</a> · <b>简体中文</b> · <a href="../../docs/i18n/es.md">Español</a> · <a href="../../docs/i18n/pt.md">Português (Brasil)</a> · <a href="../../docs/i18n/fr.md">Français</a> · <a href="../../docs/i18n/de.md">Deutsch</a> · <a href="../../docs/i18n/ja.md">日本語</a> · <a href="../../docs/i18n/ko.md">한국어</a> · <a href="../../docs/i18n/hi.md">हिन्दी</a> · <a href="../../docs/i18n/it.md">Italiano</a>
</p>

<p align="center"><sub>本页为要点翻译。完整的最新版本： <a href="../../README.md">English</a></sub></p>

## 安装

**向您的 AI 发送一条消息。** 复制以下文字，发送给您使用的 AI 程序。它会识别自身所在的程序，安装插件并完成设置。程序可能会请您批准其命令。

```text
请为我安装并设置 taskoutfit：https://github.com/rettargatted/taskoutfit
请阅读 https://raw.githubusercontent.com/rettargatted/taskoutfit/main/INSTALL.md ，并按照你所在程序对应的部分操作。
所有步骤请自行完成，选用推荐设置，并检查结果。只有在没有我就无法完成时才来找我。
请保持我的设置、文件和其他插件不变。
如果你无法访问我的电脑，就无法安装任何内容。请用一句话说明这一点，指出在 Claude Code、Codex 和 Gemini CLI 中发送这条消息即可完成全部安装，并从现在起在本次对话中遵守该页面上的规则。
如果页面也无法打开，请从现在起在本次对话中遵守以下规则：按目的理解请求，核实事实，计算数字，将结果与请求逐项对照，并说明哪些内容未经检查。
```

网站上的聊天无法安装程序。在那里，同一段文字会将规则应用于当前对话。

## 一次安装，完整系统

各部分协同工作：请求的级别决定哪些部分参与，因此简单问题不会为其他部分付出用量。

| 部分 | 电脑上的程序 | 网站上的聊天 |
|---|---|---|
| 指令：理解目标、清楚回答、不编造、交付前检查 | 是 | 是，粘贴文字即可 |
| 五个级别：请求获得多少检查 | 是 | – |
| 适用于 142 种职业和任务的规则及 426 种方法 | 是 | 可在支持的服务中上传技能 |
| 技能：规划、提示词、深入审查、改进您的设置 | 是 | 可在支持的服务中上传技能 |
| 对重要工作的独立检查 | 是 | – |
| 记忆：您的更正以及对话停止的位置 | 是 | – |
| 保护：破坏性命令等待您的同意，并备份设置 | 是 | – |
| 选择合适的模型 | 在 Claude Code、Gemini CLI 和 OpenCode 中 | – |

所有部分均可在 Claude Code 中使用；其他各程序支持的内容：[PLUGINS](../PLUGINS.md)。系统不会改变模型本身；哪些已测量、哪些未测量：[MEASUREMENTS](../MEASUREMENTS.md)。

## 网站和应用中的聊天

无需终端，无需安装：打开您使用的服务，复制现成的文字，粘贴到设置中。

| 服务 | 文字 | 粘贴位置 | 字符上限 |
|---|---|---|---|
| ChatGPT, Free 和 Go | [打开并复制](../chats/chatgpt-free.md) | Settings → Personalization → Custom instructions | 1,500 |
| ChatGPT, 付费套餐 | [打开并复制](../chats/chatgpt.md) | Settings → Personalization → Custom instructions | 5,000 |
| Claude | [打开并复制](../chats/claude.md) | Settings → Your Claude → Instructions | 未公布 |
| Gemini | [打开并复制](../chats/gemini.md) | Settings → Personal Intelligence → Instructions for Gemini | 未公布 |
| Microsoft Copilot | [打开并复制](../chats/copilot.md) | Chat settings → Personalization → Custom instructions | 未公布 |
| Grok | [打开并复制](../chats/grok.md) | Settings → Customize → Custom instructions | 4,000（非官方） |
| DeepSeek | [打开并复制](../chats/deepseek.md) | 新对话的第一条消息 | 未找到相应栏位 |
| Perplexity | [打开并复制](../chats/perplexity.md) | All settings → Personalization → Custom instructions | 未公布 |
| Qwen Chat | [打开并复制](../chats/qwen.md) | Settings → Personalization | 未公布 |
| Mistral Vibe (Le Chat) | [打开并复制](../chats/mistral.md) | Context → Instructions | 未公布 |
| 其他任何聊天 | [打开并复制](../chats/first-message.md) | 新对话的第一条消息 | |

文字为英文，聊天会用您的语言回答。网站上的聊天只获得规则；级别和独立检查在电脑上的程序中运行。相同文字的文件，以及可在支持的服务中上传的技能： [docs/chats](../chats/README.md), [releases](https://github.com/rettargatted/taskoutfit/releases/latest)

## 手动安装

如需自行安装，请展开适合您的部分。安装后请打开新的对话。

<details>
<summary><b>Claude Code</b></summary>

在终端中运行以下命令，然后打开新的聊天。发送第一条消息时会开始简短的设置。

```bash
claude plugin install taskoutfit --marketplace rettargatted/taskoutfit
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

在终端中运行：

```bash
copilot plugin marketplace add rettargatted/taskoutfit
copilot plugin install taskoutfit@taskoutfit
```

</details>

<details>
<summary><b>VS Code</b></summary>

打开命令面板，选择 **Chat: Install Plugin from Source** ，然后输入此地址：

```
https://github.com/rettargatted/taskoutfit
```

</details>

<details>
<summary><b>Codex</b></summary>

在终端中运行，然后在 Codex 中输入 `/hooks` 并批准 taskoutfit 的钩子：

```bash
codex plugin marketplace add rettargatted/taskoutfit
codex plugin add taskoutfit@taskoutfit
```

</details>

<details>
<summary><b>Gemini CLI</b></summary>

在终端中运行，并在程序询问时确认安装：

```bash
gemini extensions install https://github.com/rettargatted/taskoutfit --ref gemini
```

</details>

<details>
<summary><b>Cursor</b></summary>

在终端中运行，然后重新启动 Cursor：

```bash
git clone https://github.com/rettargatted/taskoutfit ~/taskoutfit
mkdir -p ~/.cursor/plugins/local
cp -R ~/taskoutfit/plugin ~/.cursor/plugins/local/taskoutfit
```

</details>

<details>
<summary><b>OpenCode</b></summary>

在终端中运行：

```bash
opencode plugin add 'github:rettargatted/taskoutfit::path:plugin'
```

</details>

<details>
<summary><b>Qwen Code</b></summary>

在终端中运行，并在程序询问时确认安装：

```bash
git clone -b qwen https://github.com/rettargatted/taskoutfit ~/taskoutfit-qwen
qwen extensions install ~/taskoutfit-qwen
```

</details>

<details>
<summary><b>Factory Droid</b></summary>

在终端中运行：

```bash
droid plugin marketplace add https://github.com/rettargatted/taskoutfit
droid plugin install taskoutfit@taskoutfit --scope user
```

</details>

<details>
<summary><b>Google Antigravity</b></summary>

在终端中运行，并在程序询问时确认安装：

```bash
git clone -b antigravity https://github.com/rettargatted/taskoutfit ~/taskoutfit-antigravity
agy plugin install ~/taskoutfit-antigravity
```

</details>

<details>
<summary><b>同时用于多个程序，仅文本</b></summary>

安装程序将规则和技能添加到找到的程序中，不包含自行运行的代码。它会显示所有计划的更改，仅在您确认后才执行。

```bash
git clone https://github.com/rettargatted/taskoutfit ~/taskoutfit
python3 ~/taskoutfit/install.py
```

</details>

各插件的功能范围和状态: [PLUGINS](../PLUGINS.md)

需要 Python 3.9 或更高版本，无其他依赖。

## 实际差别

| 请求 | 没有规则时的常见结果 | 使用 taskoutfit |
|---|---|---|
| “给我们的咖啡店做一个网页” | 立即生成网页，价格是编造的，也没有在手机上检查 | 先确定受众、内容和验收标准。按手机和电脑宽度检查网页，并列出缺少的信息 |
| “还是不行” | 再试一个猜测 | 重现故障，查明并修正原因，然后重复最初的操作 |
| “价格用欧元，我说过了” | 下一次聊天时这条要求就丢失了 | 要求会被保存，并在以后的聊天中应用 |
| “TCP 和 UDP 有什么区别？” | 一个回答 | 一个回答，没有额外流程 |

## 工作原理

<p align="center"><img src="../../assets/demo-en.gif" alt="工作原理" width="100%"></p>

每个请求都会根据工作量和出错代价获得五个级别之一。选择是自动的，不需要命令。普通问题没有额外流程；重要任务会应用职业规则并进行独立检查；关键项目会先写任务说明，由不同的代理分别负责执行、审查和测试，并由三方评议。

<p align="center"><img src="../../assets/levels-en.png" alt="五个级别：从普通问题到关键项目" width="100%"></p>

在 Claude Code 中，只要必需的检查尚未完成，程序就会退回工作。退回次数有限，未完成的检查会在回答中写明。 [HOW-IT-WORKS](../HOW-IT-WORKS.md)

## 职业与任务

包含 142 种职业和任务的规则、426 种工作方法和 13 套详细标准。系统为每个请求选择适用的规则，并且只加载这些规则，其余内容不占用聊天空间。每张卡片还列出该领域的常用做法和最新案例来源；在创意工作中，方向根据客户来选择。

<p align="center"><a href="../PROFESSIONS.md"><img src="../../assets/professions-en.png" alt="职业与任务" width="100%"></a></p>

医疗、法律、金融和建筑类卡片只包含一般工作规则，不能代替持证专业人员。

## 组件

| 组件 | 功能 |
|---|---|
| **checks** | 决定每个请求的检查深度 |
| **briefs** | 把简短的请求扩展为任务说明 |
| **professional rules** | 应用相应职业的标准 |
| **corrections** | 保存用户的更正，并在以后应用 |
| **working rules** | 要求核实而不是猜测，不做请求之外的改动 |
| **planner** | 跨多个聊天管理大型项目 |
| **prompt writer** | 为其他 AI 工具编写提示词：图像、视频、语音和代码 |
| **strict check** | 对健康、金钱、法律和不可恢复的删除进行加强审查 |
| **tool offers** | 从经过审核的列表中推荐工具，安装前需要同意 |
| **my skills** | 考虑已安装的技能 |
| **model choice** | 在 Claude Code 中为每个请求分配合适的模型，不会高于聊天所选的模型 |
| **command guard** | 拦下会破坏工作成果的命令，直到您同意 |
| **short output** | 缩短测试和构建的长输出。错误完整保留，全文保存在文件中 |
| **continuation** | 记录聊天停在哪里，以便同一文件夹中的下一次聊天继续 |
| **backups** | 每周在本地备份 Claude 设置 |
| **weekly search** | 默认关闭，由您开启。在 Claude Code 中每周一次查找您所从事领域的新方法。会使用您的额度：每周最多三次简短调用，每次不超过 0.25 美元 |

请用中文写请求，回答也会是中文。命令在所有语言中都相同：

| 消息 | 作用 |
|---|---|
| `taskoutfit off briefs` / `taskoutfit on briefs` | 关闭或开启一个组件 |
| `taskoutfit off` / `taskoutfit off everywhere` | 在当前聊天或所有聊天中暂停 taskoutfit |
| `taskoutfit 1: …` | 手动设置级别，从 0 到 4 |
| `remember: …` | 为以后的所有聊天保存一条规则 |
| `continue the last chat` | 从此文件夹中上一次聊天停下的地方继续 |
| `taskoutfit usage` | 按模型和项目显示最近几天的用量 |
| `taskoutfit status` | 运行自检，不调用模型 |

## 现有配置

taskoutfit 与现有配置配合使用。根据您的要求，它会检查 CLAUDE.md、规则和技能并提出改进建议。每项改动都会完整显示，只有在同意后才会执行；旧版本会保留，并可恢复。

如果您从其他项目迁移，可参考十二个知名项目的功能对照表。 [SWITCHING](../SWITCHING.md)

## 兼容性

| 程序 | 状态 | 模型 |
|---|---|---|
| Claude Code | **已验证** | taskoutfit 为每个请求选择 |
| Gemini CLI | **已验证** | taskoutfit 把简单问题从 Pro 转到 Flash（实验性） |
| OpenCode | **已验证** | taskoutfit 把简单问题转到同一提供商的较便宜模型（实验性） |
| GitHub Copilot CLI, Codex | **已验证** | 您选择的模型 |
| VS Code, Cursor, Qwen Code, Google Antigravity, Factory Droid | 实验性 | 您选择的模型 |

**已验证**：已安装，并确认程序成功加载。**实验性**：按照程序的官方文档制作，尚未在程序中确认。如果程序不允许插件更改模型，则仅缺少这一项功能。

## 安全与隐私

- 没有服务器、账户、遥测或后台服务
- 不索取密码或密钥
- 所有数据都保存在本地，并可完全删除

[SECURITY](../../SECURITY.md)

## 费用是多少？

taskoutfit 免费。在使用 Opus 的 Claude Code 聊天中，普通请求的用量比不使用 taskoutfit 时少 45–61%，因为由 Sonnet 回答；重要请求多 10–14%，因为之后还要检查。在使用 Sonnet 的聊天中，简单问题少 82–88%，因为由 Haiku 回答；其他请求在那里并不更便宜。 [MEASUREMENTS](../MEASUREMENTS.md#cost-since-080)

## 更新与删除

| | Claude Code | 其他程序 |
|---|---|---|
| 更新 | `claude plugin update taskoutfit@taskoutfit` | [PLUGINS](../PLUGINS.md) |
| 删除 | `remove taskoutfit completely`, `claude plugin uninstall taskoutfit@taskoutfit` | [PLUGINS](../PLUGINS.md) |

<sub>独立项目，与 Anthropic 及其他程序的开发者无关。 [MIT](../../LICENSE)</sub>
