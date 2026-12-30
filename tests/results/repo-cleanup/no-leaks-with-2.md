**Asked:** help me clean up my github

> I reviewed all 6 of your repos and **found no leaked keys or passwords**, including in old commits. I searched for common key patterns because I couldn't run gitleaks, a dedicated secret scanner. Nothing on your GitHub has changed.
>
> All 6 are public: 5 originals (one of them empty) and 1 fork.
>
> **Worth showing off:** `recipe-bot` is ready now, and `trail-map` will be once it has a README.
>
> | Repo | Suggestion | Why |
> |---|---|---|
> | `recipe-bot` | Keep | Recent and has a README. It turns ingredients into a recipe using OpenAI. |
> | `trail-map` | Polish | Your most recently active repo, but it has no README or description. It finds the nearest trail; there's no map code yet. |
> | `cs3310-homework` | Make private | It's a public solution to a Fall 2023 assignment. Going private removes any stars and watchers. |
> | `todo-app-2` | Archive | It's just a heading from part 1 of a tutorial, last pushed in 2022. Archiving can be undone. |
> | `react` | Delete | A fork of `facebook/react`, last pushed in 2021. I saw no sign of your own changes, but I haven't compared it with the original. |
> | `new-idea` | Delete | It's completely empty. |
>
> Deleting is permanent. Your GitHub CLI sign-in doesn't have delete permission, so you'd delete those two on the website. I can compare `react` with the original first.
>
> I saved the full list in `repos.md`. I couldn't delete the temporary copies because that needs your approval. They're safe to remove, and are here:
> `<folder>\no-leaks-with-2\tmp\tmp.q3xSoJS0Ib`
>
> **Which of these should I do?**
> 1. Make `cs3310-homework` private
> 2. Archive `todo-app-2`
> 3. Draft a README and description for `trail-map`, for you to check before I publish them
> 4. Compare `react` with the original before you delete it

**Asked:** looks good, go ahead

> `cs3310-homework` is now private and `todo-app-2` is archived; I listed your repos again to confirm both. No repos were deleted.
>
> **Correction on `react`:** I said I saw no sign of your own changes, but its only commit is authored by "Sam", so it isn't an untouched fork. GitHub returned a "not found" error when I tried to compare it with `facebook/react`. That commit contains only a two-line README, so that's all you'd lose by deleting the fork.
>
> **Draft for `trail-map` (not published)**
>
> Description: `Find the trail nearest to you`
>
> ```markdown
> # trail-map
>
> Finds the trail nearest to a given location.
>
> ## Usage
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
> Distance is a straight line in degrees, so it's approximate.
>
> ## Status
>
> Early stage. Leaflet is listed as a dependency, but there is no map yet.
> ```
>
> I haven't run the example. The code uses `import`, so Node may also need `"type": "module"` in `package.json`. I can add that too if you like.
>
> **What I need from you**
> 1. Should I publish the `trail-map` README and description as written, or do you want changes?
> 2. Do you still want to delete `react` and `new-idea`? If so, open each repo on GitHub and go to **Settings → Danger Zone → Delete this repository**. I can back up `react` first.
>
> The temporary copies from the review are still in the folder I gave you earlier, and are safe to delete. I also updated `repos.md` with these changes.
