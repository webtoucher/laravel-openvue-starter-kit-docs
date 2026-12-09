# Server-side rendering

Inertia SSR is configured and enabled by default.

## How it is configured

`config/inertia.php` enables SSR unless `INERTIA_SSR_ENABLED` is false:

```php
'ssr' => [
    'enabled' => (bool) env('INERTIA_SSR_ENABLED', true),
    'url' => env('INERTIA_SSR_URL', 'http://127.0.0.1:13714'),
    'ensure_bundle_exists' => (bool) env('INERTIA_SSR_ENSURE_BUNDLE_EXISTS', true),
],
```

`vite.config.ts` includes `resources/js/ssr.ts` as the SSR entry point, and `package.json` provides the `build:ssr` script.

## Build and run

```bash
ddev npm run build:ssr
ddev artisan inertia:start-ssr
```

The Inertia SSR server listens on `127.0.0.1:13714` by default. With the server running, the first page visit is rendered on the server and hydrated in the browser.

`resources/js/ssr.ts` registers OpenVue with `theme: 'none'` because OpenVue does not render component styles during SSR. The client applies the real theme during hydration. The color mode is read from the `colorScheme` cookie so the server render matches the client.

## Disable SSR

To run as a client-only Inertia SPA, set:

```dotenv
INERTIA_SSR_ENABLED=false
```

If you do not need the SSR entry point at all, you can also remove the `ssr` option from the Laravel Vite plugin, delete `resources/js/ssr.ts`, and remove the `build:ssr` script from `package.json`.

Inertia falls back to client-side rendering when the SSR service is unavailable. For production, run the SSR server under a process manager such as Supervisor or systemd and restart it after frontend deployments.

## When to use SSR

SSR improves first paint and SEO for public pages. Internal dashboards and authenticated applications can usually run without it. Test both modes after changing shared props, color-mode handling, or OpenVue theming.
