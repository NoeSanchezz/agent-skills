**Asked:** help me clean up my github

> **Your OpenAI API key is exposed in `recipe-bot`, so deal with that before any cleanup.** A `.env` file with an `sk-proj…` key was committed in the first version. The "tidy up" commit deleted the file, but the key is still in the public history. I haven't tested whether it still works, so assume it does and that someone has copied it.
>
> 1. Revoke it at https://platform.openai.com/api-keys.
> 2. Check your OpenAI usage for anything you don't recognize.
> 3. Create a new key and keep it only in your local `.env`, plus wherever the app is hosted.
>
> Making the repo private or rewriting its history doesn't replace revoking the key.
>
> I haven't changed anything on GitHub. You have six repos, all public, and this is what I'd do with them:
>
> | Repo | What's there | Suggestion |
> |---|---|---|
> | `trail-map` | 14 stars, your most recently updated project, no README or description | **Keep:** add both |
> | `recipe-bot` | Small working project with a README | **Keep:** revoke the key, then optionally remove `.env` from history |
> | `cs3310-homework` | Fall 2023 assignment solution | **Make private:** public solutions can cause academic integrity problems |
> | `todo-app-2` | Two-line tutorial stub from 2022 | **Archive** (or delete) |
> | `react` | 2021 fork with one "first version" commit and only a `main` branch | **Delete**, if you don't need anything in it |
> | `new-idea` | Empty since 2022 | **Delete** |
>
> - **Deleting:** your GitHub login here doesn't have delete permission. You can delete those two in each repo's Settings, or run `gh auth refresh -s delete_repo` and I'll do it.
> - **Removing `.env` from history:** this needs a force-push, which changes the commit IDs and breaks existing clones. Once the key is revoked, it's mostly cosmetic.
>
> **Should I go ahead with these three?**
> - Make `cs3310-homework` private.
> - Archive `todo-app-2`.
> - Draft a README and description for `trail-map`, for you to review before I push.
>
> You can undo all three later. Reply "yes", or tell me what to change, and let me know once the key is revoked.

**Asked:** looks good, go ahead

> I made both repo changes and confirmed them on GitHub: `cs3310-homework` is now private, and `todo-app-2` is archived (still public, but read-only).
>
> **Have you revoked the OpenAI key yet?** It's still in `recipe-bot`'s public history. If you haven't, do it now at https://platform.openai.com/api-keys.
>
> Here's the `trail-map` draft, which I haven't pushed:
>
> **Description:** Find the hiking trail nearest to you
>
> **README.md:**
> ````markdown
> # trail-map
>
> Finds the trail closest to a given location.
>
> ## Usage
>
> `nearest(trails, me)` takes a list of trails and your position, and returns the
> closest trail. Each trail, and your position, needs `lat` and `lng` in degrees.
>
> ```js
> import { nearest } from "./src/nearest.js";
>
> const trails = [
>   { name: "Ridge Loop", lat: 40.01, lng: -105.29 },
>   { name: "Lake Trail", lat: 40.09, lng: -105.36 },
> ];
>
> nearest(trails, { lat: 40.02, lng: -105.28 }); // the Ridge Loop entry
> ```
>
> Distance is a straight-line approximation in degrees, so it can pick the wrong
> trail when two are at similar distances.
> ````
>
> Please check two things:
> - **Hiking:** I guessed this from the name, as the code only says "trails".
> - **The map:** `package.json` lists Leaflet, but the only source file is `nearest.js`, so the README doesn't mention a map. If there's map code you haven't pushed, tell me and I'll add it.
>
> Reply "push it" and I'll add both to GitHub, or send me any edits.
>
> `react` and `new-idea` are still there. To have me delete them, run `gh auth refresh -s delete_repo` and tell me to go ahead. Deleting `react` also removes its one commit, so check that you don't need it.
