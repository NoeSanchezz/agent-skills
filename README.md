# Agent skills

Skills I made for things I do a lot. Each one is a folder of plain instructions that an AI agent loads when it needs them.

| Skill | What it does |
|---|---|
| [compa](skills/compa) | Explains anything, from code to features to confusing docs, like a friend would, in your own voice and with real-life comparisons. [See it in action](skills/compa/README.md) |
| [repo-cleanup](skills/repo-cleanup) | Reviews your GitHub repos, finds leaked keys, and asks before changing anything. Written from a real cleanup of my 35 repos |

## Use one

Copy the skill's folder into `~/.claude/skills/` for [Claude Code](https://claude.com/claude-code), then ask in your own words:

- "what does this file do?"
- "make this ticket make sense, then write it as a message for my manager"
- `/compa` to keep it on for the whole chat, and "compa off" to stop
- "help me clean up my GitHub"

For compa, edit `voice.md` so it sounds like you instead of me.

Skills are instructions, so read one before you install it. If you use compa at work, follow your company's rules about what you can paste into AI tools.

## License

[MIT](LICENSE)
