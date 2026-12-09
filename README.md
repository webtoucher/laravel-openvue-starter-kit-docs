# Laravel + OpenVue Starter Kit Docs

VitePress documentation for the [Laravel + OpenVue starter kit](https://github.com/webtoucher/laravel-openvue-starter-kit).

Published site: <https://webtoucher.github.io/laravel-openvue-starter-kit-docs/>

## Local development

```bash
npm install
npm run docs:dev
```

## Checks

```bash
npm run docs:check
npm run docs:build
```

`docs:check` verifies that every English page has a Russian translation, that both versions have the same heading structure, that each version links to its own locale, that every page appears in the sidebar, and that internal links resolve. Russian pages live in `src/ru` mirroring the English paths.

## Deployment

Pushes to `main` and pull requests run `.github/workflows/deploy.yml`, which checks and builds the docs. On pushes to `main`, the workflow also deploys `.vitepress/dist` to GitHub Pages; pull requests only run the checks.

Before the first deploy, open **Settings → Pages** in the repository and set **Source** to **GitHub Actions**. Without it the deploy job fails because Pages is not configured.
