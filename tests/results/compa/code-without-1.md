**Asked:** what does cart.js do?

> `cart.js` is a small in-memory shopping cart store, keyed by user ID.
>
> - **`addItem(userId, item)`** adds an item to the user's cart, creating the cart if needed. If the same `sku` is already there, it increases the quantity instead, capped at 10. Each add resets the cart's expiry to 30 minutes from now.
> - **`getCart(userId)`** returns the user's items, or an empty array if there's no cart or it has expired. Reading doesn't extend the expiry.
>
> Carts live in a module-level `Map`, so they're lost on restart and aren't shared between server processes.
>
> A few behaviors look like bugs:
>
> - **Expired carts come back:** expiry is only checked in `getCart`. If a user adds an item after their cart expires, `addItem` reuses the old cart and renews it, so the old items reappear.
> - **The 10-item cap can be bypassed:** it only applies when merging (`cart.js:6`). A first add with `qty: 50` is stored as 50, and adding 1 more then drops it to 10.
> - **Expired carts are never deleted:** they stay in the `Map`, so memory grows over time.
> - **Callers can change the cart by accident:** `getCart` returns the actual internal array, so modifying the result modifies the stored cart.
>
> The first two are the most likely to affect users, and both are small fixes in `addItem`. Want me to make them?
