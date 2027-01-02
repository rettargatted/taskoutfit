# Security: what taskoutfit reads, writes, runs and sends

For the person who approves its installation. Every statement below can be verified in [scripts/](scripts) and [hooks/](hooks): plain Python and one short JavaScript module, no dependencies, nothing compiled.

## In short

- No server, no statistics, no account, no background program.
- It asks for no passwords or keys. Connectors sign you in on their own page.
- Installation of tools and changes to existing files require approval.
- Existing instructions, rules, skills, agents and settings can be improved on request: each change is shown first, approved for one file at a time, stored with a copy of the earlier version and reversible.
- In other AI programs one marked section is added to the instruction file, after the existing text, and a copy of the original is kept.

## Reads

| What | When | Why |
|---|---|---|
| your message and the end of the last reply | every message in Claude Code | to choose how much checking it needs |
| file names in the current folder, the start of its `CLAUDE.md` and `README.md` | when a brief is written | so that the brief fits the project |
| names of your skills, plugins, hooks and connectors, your rules files | setup; the skill names also for a brief | to avoid duplicates and name the right skill |
| the text of a command, or the path of a file, before it is run or changed; the output of the command after it | every command and file change | to hold a command that would destroy work, and to shorten long output |
| the records of use that Claude Code keeps in `~/.claude/projects` | only on `taskoutfit usage` | to add up tokens by model and project; the text of the chats is not used |
| the list of installed plugins | on a request to move from another plugin | to compare the functions |
| your `CLAUDE.md`, rules, skills, agents and settings | setup, or a request to improve them | to propose corrections |
| rules files of other AI programs | only those you connect | to add the section and preserve the existing text |

## Writes

| Where | What |
|---|---|
| `~/.claude/taskoutfit` (without Claude Code: `~/.taskoutfit/data`) | your answers, corrections, state of tasks, the model chosen for each chat, copies of settings. Folders with copies can be opened only by your user |
| the same folder, `last` | for each project folder the last request and the end of the last answer of up to three chats, for 30 days, readable only by your user. `taskoutfit off continuation` stops this |
| the same folder, `history.jsonl` | for creative work: the name of the client or project and the direction chosen, in a few words, so that two clients do not receive the same solution. It stays on your computer; the last five entries of the same field are shown to the model with such a task. `fields/design/history.py forget <project>` removes a project |
| the same folder, `taste.jsonl` | for creative work: what you or a client accepted or refused and why, in a few words, with the name of the project or client. It stays on your computer; the last twelve entries of your own taste are shown to the model with such a task, to be used only when the work is for yourself |
| the same folder, `samples` and `works` | for design work: the list of strong public sites, pictures of them, and the colours, fonts, layout, idea and first screen of pages made for your projects, so that two projects do not look alike. It stays on your computer; names of projects that are too similar are shown to the model |
| the same folder, `news.json` and `samples/used.jsonl` | only while the weekly search is on: the fields of your tasks with dates, without the tasks, and what was found |
| the temporary folder of your user | the full text of an output that was shortened |
| `~/.agents/skills` | five skills, only if you connect another program. An existing skill with the same name is preserved |
| the rules file of a connected program, for example `~/.codex/AGENTS.md` | one block between `taskoutfit:start` and `taskoutfit:end` |
| `CLAUDE.md`, and instruction files, rules, skills, agents, commands, output styles and `settings.json` in the Claude settings folder | only changes shown and approved, see below |
| a repository | only on the command `connect --project`: `AGENTS.md` and `.agents/skills`, nothing personal |

The copies of Claude settings may contain keys if you keep keys there. They stay on your computer. Switch the copies off with `taskoutfit off backups`.

## Changes to existing files

`scripts/improve.py` is the only part that changes files written by the user.

- It prints the exact difference and a code. The change is applied only with that code; if the file or the proposal has changed since, the code is no longer valid.
- The earlier version is stored in `changed-files` in the data folder. `improve.py undo` lists the changes, `improve.py undo --yes` reverses them, and so does removing taskoutfit.
- A file edited after the change is not overwritten. Its earlier version is kept and its location reported.
- The script refuses permissions, sandbox settings, hooks, environment variables, key helpers, plugin and marketplace lists, the tool access of skills, files of installed plugins and any file that is not an instruction or settings file.

The code shows that a difference was displayed, not who approved it: the assistant is instructed to obtain approval, and the permission prompts of Claude Code apply to the command.

## Runs

- Six Claude Code hooks: at the start of a chat, on your message, before and after a command or a file change, when an agent finishes, when the chat finishes.
- `claude plugin disable` and `claude plugin enable` for another plugin, only after you agreed to move from it or asked to have it back.
- `hooks/model.js`, inside Claude Code, before each request to the model. It reads the decision of the script and may have a less expensive Claude model answer the request, never one above the model of the chat. It writes down which model the chat runs on. It changes nothing else in the request, reads no messages and sends nothing.
- The `claude` command, for short model calls that choose the amount of checking and write the brief: usually one or two per message, up to four when a brief is written. They have no tools and no access to files.
- Once in a while, at the start of a chat, a short job that makes the weekly copy of settings and removes old task files.
- In a checked job, agents of Claude Code. The ones that check can read files, run commands and search the web; the worker can also edit files. **Claude Code's own permission prompts apply to all of them.** They are told not to send, publish, pay or delete for good. That is an instruction, not a lock: the lock is your permission settings.
- To look at a page, a browser that is already installed, with an empty temporary profile.
- For a design task the assistant may run `fields/design/fresh.mjs`: it opens up to nine recent sites in the same kind of browser, with downloads refused, and saves one picture of them. The sites come from the list that `pool.mjs` makes from two public galleries, or, without it, from two other galleries. `work.mjs` and `seen.mjs` open the finished page in the same way; `seen.mjs` also scrolls it and moves the mouse, without pressing anything except the arrow key in slides. Only for the cover of a video, `seen.mjs covers` passes the search words to YouTube through `yt-dlp`, if you have installed it, and downloads up to nine covers. It gives no consent to cookies and types nothing. The sites see an ordinary visit from your address.
- The weekly search, **off until you switch it on** with `taskoutfit on weekly search`: once a week, at the start of a chat, in the background, `scripts/news.py` runs the two design scripts above and at most three `claude` calls with a limit of $0.25 each. Two of them may search the web, one may read one picture; no other tool is given to them. What they find is text from the internet: it is stripped of addresses, commands and markup, shortened, marked as unreviewed, and outside creative work it is not used until you keep it. `taskoutfit off weekly search` stops it.

In other programs it depends on how taskoutfit was added:

- **As a plugin**, the program runs `scripts/elsewhere.py` at the start of a chat, with each request, before and after a command or a file change and at the end of an answer; in Gemini CLI and OpenCode also before a request to the model, to choose a less expensive one for a simple question. It reads your settings and corrections, the words of the request and, in Copilot, Factory Droid and Antigravity, the end of the chat transcript, to see whether the answer says what was checked. It does not use the network or call a model. For each chat it keeps a small file in the plugin's data folder or `~/.taskoutfit/chats` for 30 days: whether a task is open and, in Cursor, the end of the last answer. For `continue the last chat` it also keeps the last request and the end of the last answer, as in the table above. Your account data are not kept.
- **With `install.py`**, none of our code runs by itself. It is text that the AI follows. When you correct it, the AI may run one command that saves the rule.

## Sends

What your AI program sends to its own provider, and the ordinary requests to the sites that the design scripts open; your request and your files are not in them. The weekly search, if you switched it on, sends the name of the profession and the date. In Claude Code that includes the message and project facts above, for the choice of checks and the brief. What looks like a key or password is masked first; a mask can miss something, so do not paste secrets into any chat.

## Updates

The plugin comes from the main branch of this repository, and Claude Code updates it by the rules you set for this marketplace. For a company, `python3 scripts/setup.py team <folder>` pins an exact commit and switches automatic updates off: see [For a team](https://github.com/rettargatted/taskoutfit/blob/main/docs/TEAMS.md).

## Undo

`python3 scripts/setup.py remove` lists everything that would be removed; `remove --yes` removes it. Approved changes to existing files are reversed first. In the instruction files of other programs only the marked section is removed and the remaining text is preserved byte for byte. Automatic tests cover both.

## Report a problem

Open an [issue](https://github.com/rettargatted/taskoutfit/issues). If publishing the details could cause harm, state only that a problem was found and in which file; a channel for the details will be agreed. There has been no outside security audit.
