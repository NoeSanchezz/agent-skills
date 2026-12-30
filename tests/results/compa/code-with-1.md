**Asked:** what does cart.js do?

> ok so `cart.js` is the shopping cart for your store. It remembers what each person added, and hides the cart if they don't add anything for 30 minutes.
>
> Say Maya adds 2 mugs. `addItem` saves them under her user ID and starts the 30-minute timer (`cart.js:3`). If she adds 3 more, it bumps that same line to 5 instead of making a second one, and every add restarts the timer. `getCart` hands back her items, or an empty list if time ran out (`cart.js:12`).
>
> A few things to watch out for:
>
> - **Expired carts come back.** The old items are only hidden, not deleted, so if Maya adds a spoon an hour later, the mugs show up again. I think that's a bug.
> - **The max of 10 has a hole.** It only kicks in when she adds more of something already in the cart, so a first add of 50 goes right through (`cart.js:6-7`).
> - **Carts only live in memory**, so a server restart wipes them all.
