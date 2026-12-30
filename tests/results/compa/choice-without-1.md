**Asked:** rest or graphql for a small app that only i work on?

> REST. GraphQL mostly pays off when multiple clients or teams need different slices of the same data. Working solo, you control both ends, so if a screen needs a different shape, you just change the endpoint. You also skip the schema, resolver, and N+1 query overhead, and get simple HTTP caching and easy debugging with curl.
>
> If both ends are TypeScript, consider tRPC or your framework's server functions (e.g. Next.js server actions). You get end-to-end types, which is much of GraphQL's appeal, with very little setup.
>
> I'd pick GraphQL only if your data is heavily nested and graph-like, you're building on an API that already speaks it, or you simply want to learn it.
