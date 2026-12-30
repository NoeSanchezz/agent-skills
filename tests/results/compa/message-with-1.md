**Asked:** turn this into a message for my manager: 'Auth svc returning intermittent 401s since 09:20. Cause: JWT signing key rotated but 2 of 6 pods still have the old key cached. Restarting those pods now, ETA 15 min. About 1 in 3 logins affected.'

> > Hey, quick heads up: since 09:20, about 1 in 3 logins have been failing on and off. The key we use to sign logins was changed, but 2 of our 6 servers are still holding on to the old one, so they're turning people away. I'm restarting those two now, and it should take about 15 minutes.
>
> If you're not sending this right away, swap "about 15 minutes" for an actual clock time so they know when to expect the fix.
