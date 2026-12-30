---
name: repo-cleanup
description: Reviews all of a person's GitHub repositories, checks them for leaked keys and passwords, and suggests which to keep, polish, archive, make private or delete, changing nothing without approval. Use when the user wants to clean up, organize, audit or review their GitHub account, repos or profile.
---

# Repo cleanup

Two phases: a review that changes nothing, then only the changes the user approves.

## Phase 1: review, read-only

Needs the GitHub CLI, signed in (`gh auth status`).

1. **List everything.** Set `--limit` above the number of repos they have, and check the count matches.
   ```sh
   gh repo list --limit 1000 --json name,description,visibility,isFork,isArchived,isEmpty,pushedAt,primaryLanguage,homepageUrl,url
   ```
2. **Look inside each one.** Read the README and top-level files. Write the summary from what the code does, not from the name.
3. **Check for secrets, including old commits.** Deleting a file doesn't remove it from history.
   - Clone into a new folder from `mktemp -d`, never into the user's current folder, and never run the code. A copy of a leaky repo contains the leak too.
   - Use `gitleaks git --redact` if it's installed. Otherwise look for `.env`, key and credential files in every commit (`git log --all --name-only --format=`) and search the contents for common key patterns.
   - Tell real secrets apart from placeholders and keys meant to be public.
   - **Never print a secret.** Report the repo, file, commit and kind of key.
   - If a repo can't be opened, say it wasn't checked. Don't count it as clean.
4. **Test homepage links.** Note any that are broken.
5. **Write `repos.md`:** name, visibility, fork or original, archived, last push, language, README yes/no, one-line summary, suggestion and a short reason.

6. **Delete the copies you made**, only that temporary folder. If you can't, tell the user where it is.

### Suggestions

| Suggestion | When |
|---|---|
| KEEP | Current, and explains itself |
| POLISH | Good work that needs a README, description or working link |
| ARCHIVE | Finished or abandoned, but fine to leave visible |
| PRIVATE | Shouldn't be public: school solutions, client work, personal details |
| DELETE | Empty, an untouched fork, or a duplicate |

If unsure between two, pick the one that's easier to undo. Never suggest DELETE for original work without saying what would be lost.

### Report, then stop

Lead with any leaked secret. If there are none, say so in one line, and don't turn placeholders into a warning. The first fix is always to **revoke the key** where it was issued, because deleting or hiding the repo doesn't turn it off. Then give the counts, the repos worth showing off, and the changes you suggest.

End by asking which changes to make. A general "looks good" doesn't cover deletions; those need a yes that names the repos.

## Phase 2: approved changes only

- Recheck each repo just before changing it, since the user may have changed it themselves.
- Archive and visibility changes: `gh repo archive`, `gh repo edit --visibility`. Before making anything public, scan its full history again. Warn that going private removes stars and watchers.
- Deleting is permanent for forks and empty repos, and risky for the rest. Offer a backup first with `gh repo clone OWNER/NAME -- --mirror`. If `gh` lacks delete permission, let the user delete it on the website rather than widening access.
- Show new READMEs and descriptions before publishing them.
- Afterward, list the repos again and report what changed, what didn't, and anything that failed.
