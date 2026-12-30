**Asked:** what is a race condition?

> ok so a race condition is a bug where the result depends on which of two things happens to finish first. The code looks fine, and it usually works, until the timing lands wrong.
>
> Picture you and your roommate sharing a bank account with $100 in it. You both check the balance at the same moment, you both see $100, and you both take out $80. Each of you did the right thing based on what you saw, but the account's now $60 in the hole. The trouble is the gap between checking and taking, since somebody else can sneak in there.
>
> Same thing in code: two requests both read "1 seat left" and both book it.
>
> They're annoying because they come and go, so if a bug vanishes when you rerun it or add logging, i'd be suspicious of this. The usual fix is to make the check and the change happen as one step nobody can interrupt, with a lock, a database transaction set up to prevent this, or an "atomic" operation.
