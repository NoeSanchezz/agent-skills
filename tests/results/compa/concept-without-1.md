**Asked:** what is a race condition?

> A **race condition** is a bug where a program's correctness depends on the timing or ordering of concurrent operations that it doesn't control. Run it once and it works; run it again with slightly different timing and it breaks.
>
> ## Classic example
>
> Two threads each increment a shared counter:
>
> ```python
> counter = 0
>
> def increment():
>     global counter
>     counter += 1
> ```
>
> `counter += 1` looks like one step, but it's really three: read, add, write. The threads can interleave like this:
>
> | Thread A | Thread B | counter |
> |---|---|---|
> | reads 0 | | 0 |
> | | reads 0 | 0 |
> | writes 1 | | 1 |
> | | writes 1 | **1** |
>
> Two increments happened, but the result is 1. This is called a *lost update*.
>
> ## Check-then-act
>
> Another common form is when something changes between checking a condition and acting on it:
>
> ```python
> if balance >= amount:      # two requests can both pass this check
>     balance -= amount      # and both withdraw
> ```
>
> Threads aren't required. The same thing happens with multiple processes, web requests hitting one database, files on disk, or `async` code that awaits between the check and the action.
>
> ## Why they're nasty
>
> They're intermittent, often appear only under load, and can vanish when you add logging or a debugger, because that changes the timing.
>
> ## How to fix them
>
> - **Locks/mutexes:** only one thread enters the critical section at a time.
> - **Atomic operations:** make the read-modify-write indivisible, such as an atomic increment or `UPDATE accounts SET balance = balance - 50 WHERE id = 1 AND balance >= 50`.
> - **Database transactions and constraints:** use a suitable isolation level, row locks, or unique constraints.
> - **Avoid shared mutable state:** use immutable data, message passing, or a single owner for each piece of data.
>
> With the lock approach, the counter becomes:
>
> ```python
> lock = threading.Lock()
>
> def increment():
>     global counter
>     with lock:
>         counter += 1
> ```
>
> A related term is **data race**, which is narrower: two threads access the same memory without synchronization, and at least one of them writes. You can have a race condition without a data race. For example, if the balance check and the withdrawal each take the lock separately, every access is synchronized, but another thread can still slip in between them.
