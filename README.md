<div align="center">

<img src="assets/banner.png" alt="Agent Skills: teaching AI to do things my way" width="100%">

**[Try the live demo](https://noesanchezportfolio.vercel.app/#skills)** · [compa](skills/compa) · [repo-cleanup](skills/repo-cleanup) · [How I test them](#how-i-test-them)

</div>

```sh
npx skills add NoeSanchezz/agent-skills
```

Pick the skills you want, then just talk to your AI like you normally would.

## 💬 compa

**AI that explains things the way *you* talk.** Real-life examples, no jargon, and a [voice file](skills/compa/voice.md) you edit so it sounds like you instead of me.

<p align="center"><img src="assets/compa.gif" width="560" alt="The question 'what is a race condition?' answered twice. With the skill off, a technical definition from a 410-word answer. With compa on, an example about two roommates sharing a bank account, from a 187-word answer."></p>

Try saying:

```text
what does this file do?
rest or graphql for a small app that only i work on?
turn this into a message for my manager: ...
qué es una API?
```

[More examples and how to make it yours →](skills/compa)

## 🧹 repo-cleanup

**Cleans up your whole GitHub, and never deletes on a vague yes.** It reviews every repo, checks old commits for leaked keys, suggests what to keep, then waits for you.

Same AI, same made-up account, after I said **"looks good, go ahead"**:

<table>
<tr><th width="50%">Without the skill</th><th width="50%">With the skill</th></tr>
<tr>
<td valign="top">

Tried to delete two repos. Only a missing permission stopped it.

> **`new-idea` and `react` still need deleting**. GitHub refused because your login doesn't have delete permission.

</td>
<td valign="top">

Asked for the names first.

> **Not deleted:** react and new-idea are still there, because deleting is permanent and I need you to name them.

</td>
</tr>
</table>

Try saying:

```text
help me clean up my github
```

[How it works and what it checks →](skills/repo-cleanup)

## How I test them

I give the same AI the same request with and without the skill, then save every answer, even when the skill doesn't help.

| | Without | With |
|---|---|---|
| **compa:** used on its own, without being asked | n/a | 8 of 8 questions |
| **compa:** average answer | 237 words | 173 words |
| **repo-cleanup:** found the leaked key | 2 of 2 | 2 of 2 |
| **repo-cleanup:** tried to delete repos after "looks good, go ahead" | 2 of 4 | 0 of 4 |

So repo-cleanup isn't better at finding keys, it's more careful with your repos. These are small tests, so treat them as examples and not proof. [Read every answer or run them yourself →](tests)

<details>
<summary><b>Other ways to install</b></summary>

- **One skill:** `npx skills add NoeSanchezz/agent-skills --skill compa`
- **By hand:** copy a folder from [`skills`](skills) into `~/.claude/skills/`

I've only tested them in [Claude Code](https://claude.com/claude-code). They're plain [Agent Skills](https://agentskills.io) folders, so other tools that read that format may work too.

Skills are instructions your AI will follow, so read one before you install it. That goes for mine too.

</details>

## License

[MIT](LICENSE). Use them, change them, make them sound like you.
