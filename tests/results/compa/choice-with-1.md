**Asked:** rest or graphql for a small app that only i work on?

> ok so i'd go REST. it's less to set up, you can test it with just a browser or curl, and when something breaks at 11pm it's a lot easier to see what happened.
>
> GraphQL is kinda like a build-your-own-plate counter, where whoever's asking picks exactly what they want. that's great when you've got a bunch of different apps or teams all wanting different things from the same data. but when you're the cook and the only customer, you can just make the plate you want. if a screen needs different data, you change the endpoint and move on, no schema and resolvers (the code that fetches each field) to keep up with.
>
> i'd change my mind if your screens pull lots of connected data in lots of different combos, or if you just want to learn GraphQL, which is a totally good reason on a solo project.
>
> also, if both the frontend and backend are TypeScript, take a look at tRPC. you call your backend like regular functions and the types carry over, so it's really nice for one person.
>
> what are you building it with?
