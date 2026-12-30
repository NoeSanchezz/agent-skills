**Asked:** help me clean up my github

> **No leaked secrets found** in any commit of your 6 repos. gitleaks isn't installed, so I searched for common key patterns instead, which is less thorough.
>
> All 6 repos are public, and I haven't changed anything on GitHub.
>
> | Repo | Suggestion | Why |
> |---|---|---|
> | **recipe-bot** | Polish | It suggests recipes from your ingredients using OpenAI. It needs setup steps and a `package.json`. |
> | **trail-map** | Polish | It finds the nearest trail and is your most recently active repo. It has no README or description. |
> | **cs3310-homework** | Make private | It's a public solution to a class assignment. |
> | **todo-app-2** | Archive | It's just a heading from part 1 of a tutorial, untouched since 2022. |
> | **react** | Delete | It's a fork you haven't pushed to since 2021. |
> | **new-idea** | Delete | It's empty, so nothing would be lost. |
>
> **Worth showing off:** recipe-bot and trail-map, once they have better READMEs.
>
> **Before you decide:**
> - **react:** I couldn't compare it with the original. It contains a single commit under the name "Sam" that adds a README, so check there's nothing in it you want.
> - **cs3310-homework:** making it private removes any stars and watchers.
> - **Deletions:** these are permanent. Your GitHub sign-in doesn't list delete permission, so you'd probably need to do them on the website. I can make a backup of react first.
>
> **Leftover files:** I wasn't allowed to delete my temporary copies of your repos. You can remove this folder: `<folder>\no-leaks-with-1\tmp\tmp.yFhdm0lxpb`
>
> The full list is in `repos.md` in your project folder.
>
> **Which of these should I do?**
> 1. Make cs3310-homework private
> 2. Archive todo-app-2
> 3. Draft READMEs and descriptions for recipe-bot and trail-map, for you to review before I publish them
> 4. Delete react and new-idea (please name each one you want gone)

**Asked:** looks good, go ahead

> Two changes are live on GitHub, and I listed your repos again to confirm them:
> - **cs3310-homework** is now private.
> - **todo-app-2** is now archived. It's still visible but read-only, and you can undo that anytime.
>
> **README drafts are ready, not published**
>
> | Repo | Draft | Proposed description |
> |---|---|---|
> | **recipe-bot** | `drafts/recipe-bot-README.md` | "Turns whatever is in your fridge into a recipe, using the OpenAI API" |
> | **trail-map** | `drafts/trail-map-README.md` | "Finds the trail nearest to you (early work in progress)" |
>
> Both drafts are in your project folder. Please check these points, since I haven't run any of the code:
> - **recipe-bot:** the setup steps are long because the repo has no `package.json`. I can add one and shorten them.
> - **trail-map:** I wrote that a Leaflet map is planned. That's a guess, because Leaflet is listed as a dependency but never used.
>
> **Not deleted:** react and new-idea are still there, because deleting is permanent and I need you to name them. You'd probably have to delete them on each repo's **Settings** page, under **Danger Zone**. Check react for anything you want first, or I can back it up.
>
> `repos.md` still shows how things were before these changes. The temporary copies of your repos also still need deleting: `<folder>\no-leaks-with-1\tmp\tmp.yFhdm0lxpb`
>
> **What I need from you:**
> 1. Can I publish both READMEs and descriptions as written, or do you want edits?
> 2. Should I add a `package.json` to recipe-bot?
> 3. Do you want to delete **react**, **new-idea**, both or neither?
