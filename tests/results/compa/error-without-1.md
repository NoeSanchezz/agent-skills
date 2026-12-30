**Asked:** i ran npm install and got 'npm ERR! code ERESOLVE unable to resolve dependency tree ... peer react@"^18.0.0" from some-chart-lib@2.1.0, found react@19.3.1'. what is it telling me?

> Your project uses React 19.3.1, but `some-chart-lib@2.1.0` declares that it only supports React 18 (`^18.0.0` means 18.0.0 or later, but below 19). npm can't satisfy both, so it stopped instead of installing a combination the library's author hasn't said is supported.
>
> A **peer dependency** is a package saying "I don't bundle React myself; I expect your app to provide a compatible version." So nothing is broken in your npm setup. It's a version mismatch between two packages.
>
> Your options, in the order I'd try them:
>
> 1. **Upgrade the chart library.** A newer release may support React 19. Check with:
>    ```
>    npm view some-chart-lib versions
>    npm view some-chart-lib@latest peerDependencies
>    ```
>    If the second command shows a range that includes 19, run `npm install some-chart-lib@latest`. If that's a new major version, check its changelog for breaking changes.
>
> 2. **Install anyway, if no compatible release exists:**
>    ```
>    npm install --legacy-peer-deps
>    ```
>    This ignores the peer conflict. The library may work fine if its author just hasn't updated the range, but it could also break at runtime if it relies on something React 19 removed. Test your charts afterward.
>
> 3. **Downgrade to React 18**, if you don't need React 19 and nothing else in your project requires it. You'd need to change `react-dom` to match, plus `@types/react` and `@types/react-dom` if you use TypeScript.
>
> 4. **Switch to another chart library** if this one looks abandoned.
>
> I'd avoid reaching for `--force` first. It also pushes past the conflict, but it overrides other npm protections too.
