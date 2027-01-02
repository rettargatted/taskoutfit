<p align="center"><img src="../../assets/cover-en.png" alt="taskoutfit" width="100%"></p>

<h1 align="center">taskoutfit</h1>

<p align="center"><b>{tagline}</b></p>

{languages}

<p align="center"><sub>{note} <a href="../../README.md">English</a></sub></p>

## {install}

**{ask_title}** {ask_intro}

```text
{ask_1}
{ask_2}
{ask_3}
{ask_4}
{ask_5}
{ask_6}
```

{ask_note}

## {sys_title}

{sys_intro}

| {sys_part} | {sys_pc} | {sys_web} |
|---|---|---|
| {sys_1} | {yes} | {paste} |
| {sys_2} | {yes} | – |
| {sys_3} | {yes} | {upload} |
| {sys_4} | {yes} | {upload} |
| {sys_5} | {yes} | – |
| {sys_6} | {yes} | – |
| {sys_7} | {yes} | – |
| {sys_8} | {several} | – |

{sys_note}

## {chats}

{chats_intro}

| {chats_service} | {chats_text} | {chats_where} | {chats_limit} |
|---|---|---|---|
| ChatGPT, {chats_free} | [{chats_open}](../chats/chatgpt-free.md) | Settings → Personalization → Custom instructions | 1,500 |
| ChatGPT, {chats_paid} | [{chats_open}](../chats/chatgpt.md) | Settings → Personalization → Custom instructions | 5,000 |
| Claude | [{chats_open}](../chats/claude.md) | Settings → Your Claude → Instructions | {chats_none} |
| Gemini | [{chats_open}](../chats/gemini.md) | Settings → Personal Intelligence → Instructions for Gemini | {chats_none} |
| Microsoft Copilot | [{chats_open}](../chats/copilot.md) | Chat settings → Personalization → Custom instructions | {chats_none} |
| Grok | [{chats_open}](../chats/grok.md) | Settings → Customize → Custom instructions | {chats_users} |
| DeepSeek | [{chats_open}](../chats/deepseek.md) | {chats_first} | {chats_nofield} |
| Perplexity | [{chats_open}](../chats/perplexity.md) | All settings → Personalization → Custom instructions | {chats_none} |
| Qwen Chat | [{chats_open}](../chats/qwen.md) | Settings → Personalization | {chats_none} |
| Mistral Vibe (Le Chat) | [{chats_open}](../chats/mistral.md) | Context → Instructions | {chats_none} |
| {chats_other} | [{chats_open}](../chats/first-message.md) | {chats_first} | |

{chats_note} [docs/chats](../chats/README.md), [releases](https://github.com/rettargatted/taskoutfit/releases/latest)

## {manual}

{man_intro}

<details>
<summary><b>Claude Code</b></summary>

{install_claude}

```bash
claude plugin install taskoutfit --marketplace rettargatted/taskoutfit
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

{man_term}

```bash
copilot plugin marketplace add rettargatted/taskoutfit
copilot plugin install taskoutfit@taskoutfit
```

</details>

<details>
<summary><b>VS Code</b></summary>

{man_vscode}

```
https://github.com/rettargatted/taskoutfit
```

</details>

<details>
<summary><b>Codex</b></summary>

{man_codex}

```bash
codex plugin marketplace add rettargatted/taskoutfit
codex plugin add taskoutfit@taskoutfit
```

</details>

<details>
<summary><b>Gemini CLI</b></summary>

{man_consent}

```bash
gemini extensions install https://github.com/rettargatted/taskoutfit --ref gemini
```

</details>

<details>
<summary><b>Cursor</b></summary>

{man_cursor}

```bash
git clone https://github.com/rettargatted/taskoutfit ~/taskoutfit
mkdir -p ~/.cursor/plugins/local
cp -R ~/taskoutfit/plugin ~/.cursor/plugins/local/taskoutfit
```

</details>

<details>
<summary><b>OpenCode</b></summary>

{man_term}

```bash
opencode plugin add 'github:rettargatted/taskoutfit::path:plugin'
```

</details>

<details>
<summary><b>Qwen Code</b></summary>

{man_consent}

```bash
git clone -b qwen https://github.com/rettargatted/taskoutfit ~/taskoutfit-qwen
qwen extensions install ~/taskoutfit-qwen
```

</details>

<details>
<summary><b>Factory Droid</b></summary>

{man_term}

```bash
droid plugin marketplace add https://github.com/rettargatted/taskoutfit
droid plugin install taskoutfit@taskoutfit --scope user
```

</details>

<details>
<summary><b>Google Antigravity</b></summary>

{man_consent}

```bash
git clone -b antigravity https://github.com/rettargatted/taskoutfit ~/taskoutfit-antigravity
agy plugin install ~/taskoutfit-antigravity
```

</details>

<details>
<summary><b>{man_several}</b></summary>

{man_several_text}

```bash
git clone https://github.com/rettargatted/taskoutfit ~/taskoutfit
python3 ~/taskoutfit/install.py
```

</details>

{man_status}: [PLUGINS](../PLUGINS.md)

{requirement}

## {diff}

| {request} | {without} | {with} |
|---|---|---|
| {d1a} | {d1b} | {d1c} |
| {d2a} | {d2b} | {d2c} |
| {d3a} | {d3b} | {d3c} |
| {d4a} | {d4b} | {d4c} |

## {how}

<p align="center"><img src="../../assets/demo-en.gif" alt="{how}" width="100%"></p>

{how_text}

<p align="center"><img src="../../assets/levels-en.png" alt="{how_levels}" width="100%"></p>

{how_enforced} [HOW-IT-WORKS](../HOW-IT-WORKS.md)

## {prof}

{prof_text}

<p align="center"><a href="../PROFESSIONS.md"><img src="../../assets/professions-en.png" alt="{prof}" width="100%"></a></p>

{prof_note}

## {parts}

| {part} | {function} |
|---|---|
| **checks** | {p_checks} |
| **briefs** | {p_briefs} |
| **professional rules** | {p_rules} |
| **corrections** | {p_corrections} |
| **working rules** | {p_working} |
| **planner** | {p_planner} |
| **prompt writer** | {p_prompts} |
| **strict check** | {p_strict} |
| **tool offers** | {p_tools} |
| **my skills** | {p_skills} |
| **model choice** | {p_model} |
| **command guard** | {p_guard} |
| **short output** | {p_output} |
| **continuation** | {p_continue} |
| **backups** | {p_backups} |
| **weekly search** | {p_news} |

{commands_note}

| {message} | {effect} |
|---|---|
| `taskoutfit off briefs` / `taskoutfit on briefs` | {c_part} |
| `taskoutfit off` / `taskoutfit off everywhere` | {c_off} |
| `taskoutfit 1: …` | {c_level} |
| `remember: …` | {c_remember} |
| `continue the last chat` | {c_continue} |
| `taskoutfit usage` | {c_usage} |
| `taskoutfit status` | {c_status} |

## {existing}

{existing_text}

{moving_text} [SWITCHING](../SWITCHING.md)

## {compat}

| {program} | {status} | {who_model} |
|---|---|---|
| Claude Code | **{checked}** | {m_claude} |
| Gemini CLI | **{checked}** | {m_gemini} |
| OpenCode | **{checked}** | {m_opencode} |
| GitHub Copilot CLI, Codex | **{checked}** | {m_you} |
| VS Code, Cursor, Qwen Code, Google Antigravity, Factory Droid | {experimental} | {m_you} |

{legend}

## {security}

- {s1}
- {s2}
- {s3}

[SECURITY](../../SECURITY.md)

## {cost}

{cost_text} [MEASUREMENTS](../MEASUREMENTS.md#cost-since-080)

## {update}

| | Claude Code | {other} |
|---|---|---|
| {u_update} | `claude plugin update taskoutfit@taskoutfit` | [PLUGINS](../PLUGINS.md) |
| {u_remove} | `remove taskoutfit completely`, `claude plugin uninstall taskoutfit@taskoutfit` | [PLUGINS](../PLUGINS.md) |

<sub>{footer} [MIT](../../LICENSE)</sub>
