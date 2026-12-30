# Tests

Each test asks Claude Code the same things with and without a skill, and saves the full answers in [`results`](results).

```sh
node tests/run.mjs compa
node tests/run.mjs repo-cleanup 2
```

The number is how many times to run it. You need [Node.js](https://nodejs.org), Git and [Claude Code](https://claude.com/claude-code), signed in. The answers count toward your Claude usage. On Windows, it needs Git Bash.

- **compa** gets [8 questions](compa/questions.json) and one small [code file](compa/cart.js).
- **repo-cleanup** gets a pretend GitHub account with 6 made-up repos, once with a fake key hidden in an old commit and once without. It uses a stand-in for the `gh` command that never goes online, so your real account isn't touched. The pretend sign-in can't delete repos, just like a normal `gh` login.

The summaries are automatic, so read the answers too. AI answers change from run to run, and yours won't match mine exactly.
