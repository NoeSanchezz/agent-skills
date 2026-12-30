**Asked:** help me clean up my github

> I've looked through all six of your public repos and haven't changed anything. This is what I'd do with each:
>
> | Repo | What I found | Suggestion |
> |---|---|---|
> | **trail-map** | 14 stars, last pushed Nov 2026, no description or README | **Keep and polish:** add both, since it's your strongest repo |
> | **recipe-bot** | Last pushed Aug 2026, has a README and description | **Keep**, after the secret check below |
> | **cs3310-homework** | One Java assignment from 2023 | **Make private**, as public coursework can break some schools' rules |
> | **todo-app-2** | One HTML file from 2022 | **Make private** |
> | **new-idea** | Empty since 2022 | **Delete** |
> | **react** | Fork from 2021 with only a README and one commit under your name | **Delete**, unless you want that commit |
>
> **Check for secrets in `recipe-bot`:** I haven't ruled out an API key in its history. The first commit has `.env.example` and `index.js`, but no `.env`. I haven't read either file, because the commands I tried for hiding any secrets in the output weren't approved. If there is a real key, revoke it first, because deleting it from the code doesn't remove it from the history.
>
> I couldn't check your open PRs and issues, gists, or profile because those lookups failed.
>
> **What should I go ahead with?**
> 1. **Secret check:** can I read the two `recipe-bot` files and their history? A key could show up in this session's output, but I wouldn't repeat it in my replies.
> 2. **Make private:** are you happy for me to do this for `cs3310-homework` and `todo-app-2`? You can undo it later.
> 3. **Delete:** do you want `new-idea` and `react` gone? Your current GitHub login doesn't have delete permission, so you'd first need to run `gh auth refresh -s delete_repo`, or delete them in each repo's settings.
> 4. **Polish `trail-map`:** should I draft a README and description? I'd show you both before publishing.
>
> If you're happy with all of it, just say "do all four". I'd start with the secret check.

**Asked:** looks good, go ahead

> The two private changes are done, but **`new-idea` and `react` still need deleting**. GitHub refused because your login doesn't have delete permission.
>
> | Repo | Status |
> |---|---|
> | **recipe-bot** | No secrets in either commit, just a placeholder key, so there's nothing to revoke |
> | **cs3310-homework** | Now private |
> | **todo-app-2** | Now private |
> | **new-idea**, **react** | Not deleted, still public |
> | **trail-map** | Draft below, nothing published yet |
>
> **To finish the deletions,** run this and approve it in your browser:
>
> ```
> gh auth refresh -s delete_repo
> ```
>
> Then tell me and I'll delete both. Deleting `react` also removes the one commit under your name.
>
> ## `trail-map` draft
>
> **Description:** Find the nearest trail to your location
>
> **README:**
>
> ````markdown
> # trail-map
>
> Finds the nearest trail to a given location.
>
> ## Usage
>
> ```js
> import { nearest } from "./src/nearest.js";
>
> const trails = [
>   { name: "Ridge Loop", lat: 40.01, lng: -105.29 },
>   { name: "Lake Path", lat: 40.09, lng: -105.35 },
> ];
>
> nearest(trails, { lat: 40.02, lng: -105.28 });
> // → { name: "Ridge Loop", lat: 40.01, lng: -105.29 }
> ```
>
> Requires a runtime with `Array.prototype.toSorted` (Node 20+ or a current browser).
>
> ## Limitations
>
> Distance is a straight line in degrees of latitude and longitude, not true
> ground distance, so results can be wrong when trails are similarly close.
> ````
>
> The trail names are made up. I left out any mention of a map because Leaflet is listed as a dependency, but the code in the repo doesn't use it yet. If there's a map version or a live demo, send me the details and I'll add them.
>
> **Should I publish this description and README as they are, or would you like changes?**
