# Deploying OpenResume Live

OpenResume Live is a static single-page app. It has **no backend, no secrets, and no environment variables**. A build is just the `dist/` folder.

## Build and check locally

```sh
npm ci
npm test && npm run test:e2e && npm run typecheck && npm run lint
npm run build              # base path "/" (any host at a domain root)
GITHUB_ACTIONS=true npm run build   # base path "/openresume-live/" (GitHub Pages project site)
npm run preview            # serves dist/ at http://localhost:4173
```

The only build setting is the base path in `vite.config.ts`. It is `/openresume-live/` when `GITHUB_ACTIONS=true`, otherwise `/`.

## Recommended host: GitHub Pages (already configured)

`.github/workflows/pages.yml` runs unit tests, browser tests, typecheck, lint, and build on every pull request. A push to `main` also uploads `dist/` and deploys it. Pull requests never deploy.

Steps for the owner (one time):

1. In the GitHub repo **heykav/openresume-live**, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Merge the pull request to `main`. Merging is what deploys.
3. Watch the **Build and deploy to GitHub Pages** run under **Actions**. When it finishes, the site is at `https://heykav.github.io/openresume-live/`.
4. Optional: add a custom domain under **Settings → Pages**. If you do, the base path must become `/`. Change the condition in `vite.config.ts`.

The repo must be public on a free plan, or on a paid plan for private Pages.

## Alternatives (not configured)

- **Cloudflare Pages:** connect the repo. Build command `npm run build`, output folder `dist`, Node 22. Uses base path `/`.
- **Vercel / Netlify:** same settings. No rewrites are needed because the app has a single route.

Each of these needs an account and a project linked to the repo. The owner should set those up; nothing in this repo creates them.

## Sharing a resume as its own static site

Inside the app, **Download website** saves one self-contained `index.html` in the chosen template. It has no scripts and a strict Content-Security-Policy, so it is safe to host anywhere. Users upload that file themselves; the app never publishes anything.
