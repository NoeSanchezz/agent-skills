**Asked:** turn this into a message for my manager: 'Auth svc returning intermittent 401s since 09:20. Cause: JWT signing key rotated but 2 of 6 pods still have the old key cached. Restarting those pods now, ETA 15 min. About 1 in 3 logins affected.'

> > **About 1 in 3 logins have been failing intermittently since 09:20. We've found the cause and expect it to be fixed in about 15 minutes.**
> >
> > The key our login service uses to verify users was changed, but 2 of our 6 servers are still using the old one, so logins that reach those two are rejected. We're restarting both now so they pick up the new key.
>
> Add the current time when you send it, so "about 15 minutes" is clear.
