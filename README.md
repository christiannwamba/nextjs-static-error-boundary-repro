# Custom error page not rendered on static App Router routes

Minimal reproduction of a known Next.js bug: in a **production build**, when a Server
Component throws on a **statically generated** route, Next.js renders its built in default
500 instead of your custom `app/error.tsx` / `app/global-error.tsx`.

Tracked upstream:
- https://github.com/vercel/next.js/issues/62046
- https://github.com/vercel/next.js/issues/69574

## TL;DR

- Throw on a static route in production, and you get the bare "Internal Server Error", not
  your custom error page.
- It works in `next dev`, so it is easy to miss. It only shows after `next build`.
- Switching the route to `dynamic = 'force-dynamic'` makes the custom error page render,
  but that gives up static caching.
- `pages/500.tsx` (included here) renders a custom branded 500 and works on the static
  path. This is the interim workaround.

## Run it

```bash
npm install
npm run build
npm start
```

Then open these URLs:

| URL                    | Route config            | What you see                                  |
| ---------------------- | ----------------------- | --------------------------------------------- |
| `/static-error/boom`   | `dynamic = 'error'`     | The bug, plus the `pages/500.tsx` workaround  |
| `/force-dynamic/boom`  | `dynamic = 'force-dynamic'` | Custom `error.tsx` renders (the working path) |
| `/notfound`            | static                  | Custom `not-found.tsx` renders                |

Tip: run `npm run dev` and open `/static-error/boom` to see it "work" in dev. That is the
trap. The bug only appears in the production build above.

## What is in this repo

| File                          | Purpose                                                        |
| ----------------------------- | ------------------------------------------------------------- |
| `app/static-error/[id]`       | Static route (`dynamic = 'error'`) that throws on a non prebuilt id |
| `app/force-dynamic/[id]`      | Same throw, but `force-dynamic` (the path that works)         |
| `app/error.tsx`               | Custom error boundary                                         |
| `app/global-error.tsx`        | Custom global error boundary                                  |
| `app/not-found.tsx`           | Custom 404                                                    |
| `pages/500.tsx`               | The workaround: a custom 500 that does render on static routes |

## Workaround details

`pages/500.tsx` is a documented Pages Router feature and coexists with the App Router. It:

- renders your branded 500 instead of the default,
- keeps the route statically cached (no `force-dynamic`),
- does not cache the failed render, so the page recovers on the next request once the
  underlying data is healthy again.

It does not give you the App Router `error` / `digest` props or `reset()`. The server side
error is still logged by Next.js either way.

## Versions

Reproduced on Next.js `15.3.3` and `16.2.9`.
