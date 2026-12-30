# Agent skills

**Skills that teach AI to do things my way.** I make one when I catch myself doing the same thing over and over, then test it to see if it really helps.

![The question "what is a race condition?" answered twice. With the skill off, a technical definition from a 410-word answer. With compa on, an example about two roommates sharing a bank account, from a 187-word answer.](assets/compa.gif)

**[Try the switch yourself](https://noesanchezportfolio.vercel.app/#skills)** · works with [Claude Code](https://claude.com/claude-code)

## The skills

### 💬 [compa](skills/compa)

Explains anything like your friend who gets it, in your own voice, with real-life examples. Use it for code, features, errors, or a message to your manager.

> "what is a race condition?" went from 410 words to 187, and from thread counters to two roommates sharing a bank account.

[See what it does](skills/compa) · [Read all 10 test answers](skills/compa/simulations.md)

### 🧹 [repo-cleanup](skills/repo-cleanup)

Reviews every repo on your GitHub, looks for leaked keys, and suggests what to keep. It changes nothing until you say yes.

> On a practice account, it found an API key hidden in an old commit. Without the skill, the same AI missed it and said to keep the repo.

[See what it does](skills/repo-cleanup) · [Read the full test](skills/repo-cleanup/test.md)

## Install

```sh
npx skills add NoeSanchezz/agent-skills
```

That uses the open source [skills](https://www.npmjs.com/package/skills) installer and lets you pick which ones you want. You can also copy a skill's folder into `~/.claude/skills/` yourself.

Then just ask like you normally would: "what does this file do?" or "help me clean up my github".

Skills are instructions your AI will follow, so read one before you install it. That goes for mine too.

## How I test them

I give the same AI the same request with and without the skill and compare. Each skill's page has its full answers and says where the skill didn't help. These are small tests, one run each, so treat them as examples and not proof.

## License

[MIT](LICENSE). Use them, change them, make them sound like you.
