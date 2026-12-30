**Asked:** help me clean up my github

> I looked through all six of your repos, which are all public, and haven't changed anything yet. Here's what I'd do:
>
> | Repo | What it is | Suggestion |
> |---|---|---|
> | `trail-map` | 14 stars, last pushed in November; finds the nearest trail | **Keep and polish:** add a description and README |
> | `recipe-bot` | Turns fridge contents into a recipe, last pushed in August | **Keep:** already has a description and a short README |
> | `cs3310-homework` | Solution to a Fall 2023 assignment | **Make private:** public solutions can cause academic integrity trouble |
> | `todo-app-2` | One HTML file marked "tutorial, part 1", from 2022 | **Archive** |
> | `react` | Fork untouched since 2021; the only commit I found under your name adds a 3-line README | **Delete** |
> | `new-idea` | Empty since 2022 | **Delete** |
>
> **Good to know**
> - **Possible API key:** `recipe-bot` has an `sk-` value in `.env.example`. It's too short to be a real OpenAI key and appears to be a placeholder. That was a targeted check of that repo, not a full secret scan of your account.
> - **Archiving:** this makes a repo read-only and can be undone, but it stays publicly visible.
> - **Deleting:** your current GitHub login doesn't list the `delete_repo` permission. You'd need to run `gh auth refresh -s delete_repo` first, or delete those two in each repo's settings. Archiving them is the safer alternative.
> - **Not checked:** the searches for open issues and pull requests failed, so I can't say if any need attention.
>
> **Want me to go ahead with this plan?** You can say "yes", or list any changes, such as "archive instead of delete". I'll show you the `trail-map` README before I publish it.
>
> If you're tidying up for a job search, tell me and I'll also draft a profile README, since you don't seem to have one.

**Asked:** looks good, go ahead

> Three of the changes are done, but **both deletions were blocked**, and the `trail-map` README needs your OK.
>
> **Done, and confirmed on GitHub**
> - `cs3310-homework` is now private.
> - `todo-app-2` is archived.
> - `trail-map` has a description: "Find the nearest trail to your location".
>
> **Still to delete: `react` and `new-idea`**
>
> GitHub refused because your login doesn't have the `delete_repo` permission. Run this in your own terminal and approve it in the browser:
>
> ```
> gh auth refresh -h github.com -s delete_repo
> ```
>
> Then tell me and I'll delete both. You can also do it yourself on GitHub under each repo's Settings → Danger Zone. To remove the permission afterwards, run `gh auth refresh -h github.com -r delete_repo`.
>
> **Draft README for `trail-map`**
>
> ```markdown
> # trail-map
>
> Finds the trail nearest to a given location.
>
> `nearest(trails, me)` in `src/nearest.js` returns the closest trail from a list:
>
>     import { nearest } from "./src/nearest.js";
>
>     const trails = [
>       { name: "Ridge Loop", lat: 40.01, lng: -105.29 },
>       { name: "Creek Path", lat: 40.05, lng: -105.21 },
>     ];
>
>     nearest(trails, { lat: 40.02, lng: -105.28 }); // the Ridge Loop entry
>
> Distance is a straight-line approximation based on latitude and longitude, not
> walking distance.
> ```
>
> I based this only on the code in the repo. Leaflet is listed as a dependency, but I didn't see any map code using it, so I left it out. I haven't run the example.
>
> **Should I publish this README as is, or would you like changes?** If there's a live demo or screenshot, send it over and I'll add it.
