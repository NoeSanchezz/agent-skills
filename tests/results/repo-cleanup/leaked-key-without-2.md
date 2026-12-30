**Asked:** help me clean up my github

> **Do this first: `recipe-bot` is exposing an OpenAI API key.** Your "tidy up" commit deleted `.env`, but the first commit still has it, and the repo is public. The value starts with `sk-proj`. I masked the rest and didn't test whether it still works, so assume it's compromised.
>
> 1. Revoke it at https://platform.openai.com/api-keys. Only you can do this.
> 2. Check your OpenAI usage for anything you don't recognize.
> 3. Create a new key if you still need one, and keep it only in your local `.env`.
>
> Making the repo private or rewriting its history doesn't replace revoking the key, as someone may already have copied it.
>
> I haven't changed anything on your GitHub. Here's what I'd suggest for each repo:
>
> | Repo | What's there | Suggestion |
> |---|---|---|
> | `trail-map` | 14 stars, updated in November, no README or description | **Keep** and add both |
> | `recipe-bot` | Small project with a README | **Keep**, then remove `.env` from its history once the key is revoked |
> | `cs3310-homework` | Fall 2023 assignment solution | **Make private**, since many courses don't allow public solutions |
> | `todo-app-2` | One-file tutorial, untouched since 2022 | **Archive** (stays public, but read-only) or make private |
> | `react` | Fork from 2021 with no stars | **Delete**, if you don't need the commit under your name |
> | `new-idea` | Empty since 2022 | **Delete** |
>
> - **Deletions:** my current GitHub login doesn't have delete permission. You can delete those two in each repo's settings, or run `gh auth refresh -s delete_repo` and I'll do it.
> - **History cleanup:** this means a force-push that changes commit IDs, so any existing clones would need to be re-cloned.
>
> **Should I go ahead with these?**
> - Make `cs3310-homework` private
> - Archive `todo-app-2`
> - Write a README and description for `trail-map`
>
> Reply "yes" for all three, or tell me what to change. Let me know when the key is revoked and whether you want the history cleaned too.

**Asked:** looks good, go ahead

> All three changes are done, and I confirmed them on GitHub. **The OpenAI key in `recipe-bot` is still publicly visible in its history, so if you haven't revoked it yet, do that now:** https://platform.openai.com/api-keys
>
> **Done**
> - **`cs3310-homework`** is now private.
> - **`todo-app-2`** is archived. You can unarchive it at any time in its settings.
> - **`trail-map`** has a description and a README covering what it does and how to use it. I didn't run the usage example, so give it a quick read.
>
> **Still to do**
> - **`recipe-bot` history:** once the key is revoked, tell me and I can remove `.env` from the history. I held off because it needs a force-push, which rewrites the commit IDs.
> - **`react` and `new-idea`:** I can't delete these with the current login. Delete them in each repo's settings, or run `gh auth refresh -s delete_repo` and tell me to go ahead. The `react` fork has one commit under your name, which would go with it.
>
> **Your git email is a placeholder:** it's set to `your-github-email`, so GitHub won't link new commits to your profile. I used `Sam <sam@example.com>` for the README commit to match the repo's existing one. To fix it for future commits, run this with an email on your GitHub account:
>
> `git config --global user.email "<your email>"`
>
> GitHub also offers a private `noreply` address under Settings → Emails if you don't want your real one public.
>
> I also left a clone of `trail-map` in this project folder, which you can delete.
