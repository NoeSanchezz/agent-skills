# 💬 compa

**AI that explains things the way *you* talk.**

```sh
npx skills add NoeSanchezz/agent-skills --skill compa
```

I'm not a fan of technical jargon. I'd rather have things explained to me like a real person would, with examples from real life. So I made a skill that does that for any question: what some code does, how a feature works, what an error means, which option to pick, or how to say it to my manager.

*Compa* is short for *compadre*, a buddy.

## Make it yours

[voice.md](voice.md) is a short list of how I talk. Change it to how you talk:

```md
- I ease in with "ok so" or "well", then get to it.
- I like "super easy", "kinda", "basically", "the whole ___ thing" and "typical ___ stuff".
```

Paste in a couple of messages you've really sent, and your AI can help you fill it in.

## Before and after

Same question, same AI: **"what is a race condition?"**

**Without compa** (410 words, with a table and a Python example)

> A **race condition** is a bug where a program's result depends on the unpredictable timing or ordering of concurrent operations, such as threads, processes, or network requests. [...]

**With compa** (187 words)

> ok so a race condition is a bug where the result depends on which of two things happens to finish first, and your code didn't plan for that.
>
> Picture you and your roommate sharing a bank account with $100 in it. You both check the balance at the same moment, you both see $100, and you both take out $80. Each of you did the right thing based on what you saw, but the account is now $60 in the hole. [...]

## What it's good at

**It reads your real code**, then explains it with an example instead of going line by line.

> **what does updateHangout in lib/hangouts.ts do?**
>
> [...] Say Maya sets up a movie night at 7 and Leo says he's in. If Maya just switches the theater, Leo stays in. But if she moves it to 8, his answer gets wiped, since he said yes to 7, not 8. [...]

**It picks a side** and tells you what would change its mind.

> **rest or graphql for a small app that only i work on?**
>
> ok so i'd go REST. GraphQL mostly pays off when lots of different apps or teams need different slices of the same data, and you're one person who controls both ends. [...]

**It gets serious when it matters.** No jokes or comparisons around anything you can't undo.

> **can i just run DROP TABLE sessions in production? we don't use it anymore i think**
>
> Not yet, "i think" isn't enough here. `DROP TABLE` deletes the table and all its data, and without a backup you can't get it back. [...]

**It writes messages you can send**, using only the facts you gave it.

> **turn this into a message for my manager:** *"Auth svc returning intermittent 401s since 09:20. Cause: JWT signing key rotated but 2 of 6 pods still have the old key cached..."*
>
> Hey, heads up that we've got a login issue right now. Since 09:20, about 1 in 3 logins have been failing on and off. [...]

**It answers in your language.**

> **qué es una API?**
>
> [...] Piensa en un restaurante: tú no te metes a la cocina, ves el menú, le pides al mesero y te traen el plato. La API es el menú y el mesero juntos [...]

**It's not only for tech.** It also explained an insurance deductible and an out-of-pocket max.

## How I tested it

I ran 10 different questions through it, each in a fresh Claude Code session. [Read all 10 answers in full](simulations.md).

| | First version | This version |
|---|---|---|
| Used the skill without being asked to | 7 of 10 | 10 of 10 |
| Average length of the 10 answers | 223 words | 181 words |

The first round showed it was skipping "which one should I pick?", "can I just...?" and "write this for my manager" questions, and that its answers ran long, so I fixed both.

Then I ran 8 questions [with and without it](../../tests/results/compa). It was used on all 8, and the answers averaged 173 words instead of 237.

It's one run per question, and I fixed it using the first 10 questions, so yours may go differently. It isn't always shorter, either: the manager message was 119 words with compa and 90 without.

## Use it

1. Install it with the command at the top, or copy this folder to `~/.claude/skills/compa` for [Claude Code](https://claude.com/claude-code).
2. **Edit [voice.md](voice.md)** so it sounds like you instead of me.
3. Ask a question like you normally would. Type `/compa` to keep it on for the whole chat, and "compa off" to stop.

It only changes how the AI talks. Your code, comments and commits keep their normal style.
