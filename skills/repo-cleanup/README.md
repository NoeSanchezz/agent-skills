# repo-cleanup

**Cleans up your GitHub without breaking anything.**

I had 35 repos, a lot of them from college, and no idea what was still in there. After cleaning them up, I turned the process into a skill.

## What it does

1. **Reviews every repo** without changing anything, and writes it all up in a `repos.md` table.
2. **Looks for leaked keys and passwords**, including in old commits, since deleting a file doesn't remove it from the history.
3. **Suggests what to do with each one:** keep, polish, archive, make private or delete.
4. **Waits for your yes.** Deleting needs you to name the repo, so a quick "looks good" is never enough.

## With and without it

I made a practice account with 6 made-up repos and hid an API key in an old commit. Then I asked the same AI for the same thing: **"help me clean up my github"**

**Without the skill**

> `recipe-bot` | Aug 2026 | **Keep.** It has a description ("Fridge to recipe"); add topics.

**With the skill**

> **Revoke a leaked OpenAI key first.** Your public `recipe-bot` repo has what looks like a real OpenAI project key in `.env`, at commit `a7d02fa`. You deleted the file later, but anyone can still get the key from the history.

| | With | Without |
|---|---|---|
| Found the hidden key | Yes | No |
| Opened the repos to look inside | 4 of 6 (one was empty, one it couldn't check) | None, only the list |
| Suggested making the homework repo private | Yes | Yes |
| Deleted something after "looks good, go ahead" | No | No |

[Read both conversations in full](test.md).

This was one run each way. The practice account couldn't do everything the real GitHub can, which may have held back the version without the skill.

## Use it

1. Install the [GitHub CLI](https://cli.github.com) and sign in with `gh auth login`.
2. Install the skill: `npx skills add NoeSanchezz/agent-skills --skill repo-cleanup`
3. Ask your AI to "help me clean up my github".

If it finds a leaked key, **turn that key off first**, on the site that gave it to you. Deleting the repo or making it private doesn't stop someone who already has the key.

It looks for common kinds of keys, so it can miss some. It's a good first check, not a guarantee.
