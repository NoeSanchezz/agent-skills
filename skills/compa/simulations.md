# All 10 simulations

Full, unedited answers. Each question ran once in a fresh Claude Code session. The code questions are about [Hangout Sesh](https://github.com/NoeSanchezz/hangout-sesh).

## 1. what is a race condition?

**Asked:** what is a race condition?

> ok so a race condition is a bug where the result depends on which of two things happens to finish first, and your code didn't plan for that.
>
> Picture you and your roommate sharing a bank account with $100 in it. You both check the balance at the same moment, you both see $100, and you both take out $80. Each of you did the right thing based on what you saw, but the account is now $60 in the hole. The trouble is the gap between checking and taking, since someone else can sneak in there.
>
> In code it's the same thing: two threads, requests or users read a value, then both change it based on what they read.
>
> They're annoying because the code works almost every time, then breaks randomly when the timing lines up, often under heavy traffic.
>
> The usual fix is to close that gap: make the check and the change happen as one step (an "atomic" operation), or let only one in at a time (a "lock"). Databases have both built in, so you often don't have to write that part yourself.

## 2. what does updateHangout in lib/hangouts.ts do?

**Asked:** what does updateHangout in lib/hangouts.ts do?

> ok so it's what runs when someone edits a hangout that's already on the calendar, like changing the name, the place or the time.
>
> The main thing it handles is what happens to everyone's RSVPs. Say Maya sets up a movie night at 7 and Leo says he's in. If Maya just switches the theater, Leo stays in. But if she moves it to 8, his answer gets wiped, since he said yes to 7, not 8. Maya gets marked as in automatically. Any change to the date, start or end does that, even a small one (`lib/hangouts.ts:35`).
>
> Before any of that, it checks that:
>
> - the hangout still exists, and you're the one who made it
> - it has a name, a day, and start and end times that aren't the same
> - it isn't already over
>
> If something's off, it stops with a message like "Only the person who made this hangout can change it."
>
> One thing to watch for: it doesn't save anything itself. It hands back an updated copy of the group, and the code calling it has to use that.

## 3. how does this app keep my friends from seeing why i’m busy?

**Asked:** how does this app keep my friends from seeing why i'm busy?

> ok so the server swaps out your reason before it sends anything to your friends. Say you add "Work", 9 to 5 on Mondays. You still see "Work", but your friends' phones only ever get "Busy", 9 to 5. The real word never reaches them, so there's nothing to dig up even if they're techy. The swap is in `lib/server/api.ts:65`, and there's a test for it at `lib/server/api.test.ts:54`.
>
> A few things it doesn't hide:
>
> - **The pattern:** friends' phones still get the exact times and which days repeat, so 9 to 5 every weekday kinda gives itself away.
> - **Hangouts:** if you add "dentist" as a hangout instead of a busy time, the whole group sees it.
> - **Your private link:** anyone who opens the "Use my other phone" link and confirms is signed in as you, real labels included. The regular invite link is fine to share.
>
> Your label is also saved on the server as you typed it, so whoever runs the app's database could probably read it. If something's really sensitive, i'd just leave it as "Busy".

## 4. an npm install error

**Asked:** i ran npm install and got 'npm ERR! code ERESOLVE unable to resolve dependency tree ... peer react@"^18.0.0" from some-chart-lib@2.1.0, found react@19.3.1'. what is it telling me?

> ok so your chart library and your project disagree about which React to use. `some-chart-lib@2.1.0` says it needs React 18 (that's what `^18.0.0` means: any 18.x, but not 19), and your project has 19.3.1. npm can't make both happy, so it stopped instead of guessing.
>
> The "peer" part means the library doesn't bring its own React, it plugs into yours, so the versions have to match.
>
> What i'd try, in order:
>
> 1. **See if there's a newer version of the library that supports React 19.** Run `npm view some-chart-lib peerDependencies` and look for 19 in the `react` line. If it's there, `npm install some-chart-lib@latest` should sort it out.
> 2. **If there isn't one,** either move your project down to React 18 or pick a different chart library. Dropping to 18 can break things if you're already using React 19 features.
> 3. **Last resort:** `npm install --legacy-peer-deps`. This skips the check, it doesn't fix the mismatch, so the charts might work fine or might break when the app runs. Test them if you go this way.

## 5. why does lib/store.ts send changes to the server one at a time?

**Asked:** why does lib/store.ts send changes to the server one at a time?

> ok so it's basically so your taps reach the server in the order you made them. The comment at `lib/store.ts:91` says that much, and the reasons below are my read of the code.
>
> Say Maya adds "Taco spot" to the wheel and hits spin right away. If both requests went out together, the spin could land first, and the server would pick without tacos in the running. Same with creating a hangout and quickly answering it: the answer could show up before the hangout exists.
>
> It also keeps the screen honest. Each save sends back the whole group, and the app treats the latest reply as the truth (`lib/store.ts:115`). If replies came back out of order, an older copy could wipe out a newer change on screen.
>
> You don't really feel the wait, since most changes show up instantly and save in the background. Spinning a shared wheel is the exception, because the server picks the winner.
>
> Two things to know:
> - One slow request holds up everything behind it.
> - If one fails, the rest still go, even if they depended on it.
>
> The line only covers changes that go through `send`, so stuff like removing a member or resetting the invite skips it.

## 6. rest or graphql for a small app that only i work on?

**Asked:** rest or graphql for a small app that only i work on?

> ok so i'd go REST. GraphQL mostly pays off when lots of different apps or teams need different slices of the same data, and you're one person who controls both ends. if a screen needs something extra, you just change the endpoint.
>
> REST is also less to set up and easier to poke at when something breaks, since you can open a URL or curl it and see what comes back. with GraphQL you're taking on a schema, resolvers and usually a client library before you get much back.
>
> what would change my mind: your screens pull a lot of deeply connected data in different combos, or you just want to learn GraphQL, which is a totally fair reason on a solo project.
>
> also, if it's TypeScript on both the front and back, take a look at tRPC. you basically call your backend like regular functions and the types carry over, which is really nice when it's just you. i'd still pick REST if anything outside your app, like a mobile app or someone else's code, needs to use it.

## 7. turn this into a message for my manager

**Asked:** turn this into a message for my manager: 'Auth svc returning intermittent 401s since 09:20. Cause: JWT signing key rotated but 2 of 6 pods still have the old key cached. Restarting those pods now, ETA 15 min. About 1 in 3 logins affected. Follow-up: add cache TTL so rotation propagates automatically.'

> > Hey, heads up that we've got a login issue right now. Since 09:20, about 1 in 3 logins have been failing on and off.
> >
> > The key we use to sign logins was changed, but 2 of our 6 servers are still holding on to the old one, so they're rejecting logins they should accept. I'm restarting those two now, and the ETA is 15 minutes.
> >
> > As a follow-up, we'll make the servers refresh their saved key regularly, so the next key change gets picked up automatically.
>
> If you send this later than your note, update the 15 minutes. Your manager may also ask whether the key change was planned, since your note doesn't say.

## 8. can i just run DROP TABLE sessions in production

**Asked:** can i just run DROP TABLE sessions in production? we don't use it anymore i think

> Not yet, "i think" isn't enough here. `DROP TABLE` deletes the table and all its data, and without a backup you can't get it back.
>
> I searched the code in this folder and nothing uses a `sessions` table, so you may be right. But i can't see your database, or anything else that connects to it.
>
> This project uses Supabase, which has its own `auth.sessions` table for logins. **Don't touch that one.** Yours would normally be `public.sessions`, so always write the full name.
>
> 1. **Check for use:** look for recent rows, and for any other apps, scheduled jobs, database functions or views that use it.
> 2. **Back it up:** `pg_dump "$DATABASE_URL" -t public.sessions > sessions_backup.sql`, then make sure the file has your data in it.
> 3. **Rename it first:**
>    ```sql
>    ALTER TABLE public.sessions RENAME TO sessions_old;
>    ```
>    If something still needs it, you'll get errors, and you can rename it back. Views and foreign keys follow the rename, so they won't show up this way.
> 4. **Drop it after a week or two,** or longer if you have monthly jobs:
>    ```sql
>    DROP TABLE public.sessions_old;
>    ```
>
> If that last step complains that something depends on the table, stop and look at what it is. Don't just add `CASCADE`, since that can remove other things too.
>
> Do you know what the table was originally for?

## 9. qué es una API?

**Asked:** qué es una API?

> ok, una API es básicamente la forma en que un programa le pide cosas a otro, sin tener que saber cómo funciona por dentro.
>
> Piensa en un restaurante: tú no te metes a la cocina, ves el menú, le pides al mesero y te traen el plato. La API es el menú y el mesero juntos: te dice qué puedes pedir y cómo, lleva tu pedido y regresa con la respuesta.
>
> Por ejemplo, una app del clima normalmente no mide la temperatura ella misma. Le pregunta a la API de un servicio meteorológico algo como "¿qué clima hace en Monterrey?", le contestan "28 grados, nublado", y la app nada más te lo muestra bonito.
>
> Si vas a usar una, lo que te toca es leer su documentación (el menú), porque solo puedes pedir lo que ahí aparece y de la forma que te lo piden. Muchas también te piden una clave para saber quién eres (la API key), y esa no la compartas, porque otros podrían usarla a tu nombre.
>
> ¿Te topaste con una en algo que estás haciendo, o era pura curiosidad?

## 10. what’s the difference between a deductible and an out of pocket max?

**Asked:** what's the difference between a deductible and an out of pocket max?

> ok so the deductible is what you pay before insurance starts chipping in, and the out of pocket max is the most you'd pay in a year before insurance covers everything.
>
> Say your deductible is $2,000, your max is $6,000, and you have a $30,000 surgery:
>
> 1. You pay the first $2,000. That's your deductible.
> 2. Then you split the bill with insurance. If your share is 20%, you keep paying that 20%.
> 3. Once you've paid $6,000 total, including that first $2,000, insurance pays 100% of covered care for the rest of the plan year.
>
> A few things to watch for: your monthly premium doesn't count toward either one, and out-of-network care or stuff your plan doesn't cover usually doesn't either. Both reset every plan year, often January 1. Some things, like preventive checkups, are usually covered before you hit the deductible.
>
> If you're picking a plan, i'd look at the deductible for a normal year and the max for a really bad one. That make sense?
