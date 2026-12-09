# Contributing

## Setup

```bash
npm install
npm run docs:dev
```

The site is built with VitePress. English pages are in `src`; Russian pages mirror the same paths under `src/ru`.

## Pages

Every English page has a Russian counterpart at the same path under `src/ru`. When you add, rename, or remove a page, make the same change in `src/ru` and update `.vitepress/config.mts` if the page should appear in the sidebar.

Internal links start with `/`. Russian pages use the `/ru/` prefix; English pages do not.

## Checks

```bash
npm run docs:check
npm run docs:build
```

`docs:check` verifies that each English page has a Russian mirror, that both versions have the same heading structure, that Russian pages link to `/ru/...` and English pages do not, that every page is listed in the sidebar, and that internal links resolve. Both commands run on every pull request and must pass before merging.

## Commits and releases

Keep documentation changes and their Russian translations in the same commit. The docs describe the current state of the starter kit and do not keep version history or "what's new" pages.

## License

The starter kit and this documentation are released under the [MIT License](https://github.com/webtoucher/laravel-openvue-starter-kit/blob/master/LICENSE).
