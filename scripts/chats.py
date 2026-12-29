"""The instructions for chats on websites and in apps: one text per service, made from prompts/rules.md. build.py lays them out in docs/chats/."""
import home

CHECKED = "29 December 2026"
RELEASE = "https://github.com/rettargatted/taskoutfit/releases/latest/download"
OPENAI = "https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions"
MEMORY = "What you remember from earlier chats may be out of date: if it affects the answer, say what you relied on."
FIRST = "Open a new chat, paste the text as the first message and send it. The chat answers that it is ready; then write your request. The text applies to that chat only, so repeat this in each new one."
# file: name, the lines that suit this service only, where to paste, the largest number of characters or None, what is known about the limit, source
SERVICES = {
    "chatgpt-free": ("ChatGPT, Free and Go", "", "On the web and on the computer: Settings → Personalization → Custom instructions → ChatGPT. On a phone: Settings → Customize ChatGPT. Paste the text and save it.",
                     1500, "OpenAI allows 1,500 characters on the Free and Go plans, so this is the short version.", OPENAI),
    "chatgpt": ("ChatGPT, paid plans", MEMORY, "On the web and on the computer: Settings → Personalization → Custom instructions → ChatGPT. On a phone: Settings → Customize ChatGPT. Paste the text and save it.",
                5000, "OpenAI allows 5,000 characters on the Plus, Pro, Business, Enterprise and Education plans.", OPENAI),
    "claude": ("Claude", MEMORY, "Click your initials in the lower left corner, then Settings → Your Claude → Instructions. In the older layout: Settings → Account → Instructions for Claude. Paste the text and save it.",
               None, "Anthropic publishes no limit for this field.", "https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features"),
    "gemini": ("Gemini", MEMORY, "On gemini.google.com: Settings → Personal Intelligence → Instructions for Gemini → Add. Paste the text and submit it. Google keeps an instruction for up to 18 months.",
               None, "The help page of Google names no limit for one instruction.", "https://support.google.com/gemini/answer/16598625?hl=en"),
    "copilot": ("Microsoft Copilot", "When you use my emails, meetings or files, name the one each statement comes from.", "In Copilot Chat with a Microsoft 365 account: Settings and more (…) → Chat settings → Personalization → Custom instructions → Edit instructions. Paste the text and save it. If your version has no such field, use the [first message](first-message.md).",
                None, "No limit was found in the help pages of Microsoft.", "https://support.microsoft.com/en-us/microsoft-365-copilot/customize-how-microsoft-365-copilot-responds-to-you"),
    "grok": ("Grok", "A post on X is a claim, not proof: confirm it with a primary source or say that it is unconfirmed.", "On grok.com: Settings → Customize → Custom instructions. Paste the text and save it. [Users have reported](https://forum.cursor.com/t/grok-saved-customize-groks-response-not-auto-applied-on-new-chats-web-android-including-x-url-entry/174799) that saved instructions were not applied in some new chats; if that happens, use the [first message](first-message.md).",
             4000, "Guides by third parties name 4,000 characters; no page of xAI that confirms it was found.", "https://aitoolsrecap.com/Blog/grok-agent-settings-explained-2026"),
    "deepseek": ("DeepSeek", None, FIRST, None, "No field for standing instructions was found in the DeepSeek chat; users ask for one in its repository. This is therefore a first message.", "https://github.com/deepseek-ai/DeepSeek-V3/issues/1366"),
    "perplexity": ("Perplexity", "Name the source next to each important statement. If all sources repeat one original, say so and count it as one.", "Click your avatar in the lower left corner, then All settings → Personalization → Custom instructions. Paste the text and save it.",
                   None, "No limit was found in the help pages of Perplexity for this field.", "https://www.perplexity.ai/help-center/en/articles/10352993-account-settings"),
    "qwen": ("Qwen Chat", "", "Sign in and open [chat.qwen.ai/settings/personalization](https://chat.qwen.ai/settings/personalization). Paste the text and save it. If there is no field for it, use the [first message](first-message.md).",
             None, "No limit was found. The page itself was named by the Qwen team; it opens only after signing in and was not viewed.", "https://github.com/QwenLM/Qwen3/discussions/1792"),
    "mistral": ("Mistral Vibe, formerly Le Chat", "", "In the left sidebar: Context → Instructions. Choose a tone, paste the text and save it.",
                None, "The documentation of Mistral names no limit.", "https://docs.mistral.ai/vibe/work/web/custom-instructions"),
    "first-message": ("Any other chat", None, FIRST, None, "The text is sent as an ordinary message, so no settings are needed.", None),
}


def text(key, own=()):
    """What the person pastes. A chat without a field for instructions gets them as a first message.
    own: the person's saved rules, added while they fit; those that do not fit are left out from the oldest on."""
    for start in range(len(own) + 1):
        rules = "\n\n## My own rules\n" + "\n".join(own[start:]) if own[start:] else ""
        body = base(key, rules)
        if len(body) < (SERVICES[key][3] or 6000):
            break
    return body


def base(key, own=""):
    extra, limit = SERVICES[key][1], SERVICES[key][3]
    if limit and limit < 2000:
        return home.rule("Short") + own
    full = home.rule("Full") + own
    if extra is None:
        return full.replace("for every conversation", "for this chat from now on", 1) + "\n\nReply to this message only that you are ready, in my language, and wait for my request."
    return full + (f"\n\n## In this service\n- {extra}" if extra else "")


def page(key):
    name, _, where, limit, known, source = SERVICES[key]
    body = text(key)
    short = "" if limit or key in ("deepseek", "first-message") else " If the field does not take the whole text, use the [short version](chatgpt-free.md)."
    return "\n".join([
        "<!-- Made by scripts/build.py from prompts/rules.md and scripts/chats.py: edit those -->",
        f"# Instructions for {name}", "",
        "1. Copy the text below with the button in its corner, or " + f"[download it as a file]({RELEASE}/{key}.txt).",
        f"2. {where}", "",
        "Keep what is already in the field: add this text after it.\n" if SERVICES[key][1] is not None else "",
        "```text", body, "```", "",
        f"{len(body):,} characters. {known}{short}" + (f" [Source]({source}), checked on {CHECKED}." if source else ""), "",
        "[All services](README.md)", ""])


def index():
    rows = "\n".join(f"| [{s[0]}]({k}.md) | {'first message' if s[1] is None else 'settings'} | {f'{s[3]:,}' if s[3] else 'not published' if s[1] is not None else 'not needed'}{', not confirmed by xAI' if k == 'grok' else ''} | {len(text(k)):,} | [{k}.txt]({RELEASE}/{k}.txt) |" for k, s in SERVICES.items())
    return f"""<!-- Made by scripts/build.py from scripts/chats.py: edit that file -->
# Instructions for chats on websites and in apps

Open your service, copy the text and paste it where the page says. No terminal and no installation are needed. The text is in English; the chat answers in the language you write in.

| Service | Where it goes | Limit, characters | Text, characters | File |
|---|---|---|---|---|
{rows}

The rules are the same everywhere; the length and a line or two follow the service. Menu names and limits were checked on {CHECKED} and may change.

What this does not do: a chat on a website gets the rules only. The levels, the cards of the professions, the independent checks and the backups work in [programs on the computer](../../README.md#installation). How far the text improves the answers of each service was not measured, see [MEASUREMENTS.md](../MEASUREMENTS.md#not-measured-and-not-tested).

Some services also accept skills as files, for example claude.ai. Those of taskoutfit, among them the rules and methods of 142 professions, are ready in the [latest release](https://github.com/rettargatted/taskoutfit/releases/latest).
"""


def files():
    return {"docs/chats/README.md": index(), **{f"docs/chats/{k}.md": page(k) for k in SERVICES}}
