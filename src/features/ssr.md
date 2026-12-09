# Server-side rendering

Inertia SSR is configured and enabled by default.

## Configuration

`config/inertia.php` reads SSR settings from the environment:

```php
'ssr' => [
    'enabled' => (bool) env('INERTIA_SSR_ENABLED', true),
    'url' => env('INERTIA_SSR_URL', 'http://127.0.0.1:13714'),
    'ensure_bundle_exists' => (bool) env('INERTIA_SSR_ENSURE_BUNDLE_EXISTS', true),
],
```

`vite.config.ts` includes `resources/js/ssr.ts` as the SSR entry point. `package.json` provides the `build:ssr` script.

## Build and run

```bash
ddev npm run build:ssr
ddev artisan inertia:start-ssr
```

The SSR server listens on `127.0.0.1:13714` by default. With it running, the first page visit is rendered on the server and hydrated in the browser.

`resources/js/ssr.ts` registers OpenVue with `theme: 'none'` because OpenVue styles are applied on the client. The color mode is read from the `colorScheme` cookie so the server render matches the client. See [Theming](/features/theming) for the color mode setup.

## Disable SSR

Set the following value and rebuild the frontend:

```dotenv
INERTIA_SSR_ENABLED=false
```

```bash
ddev npm run build
```

If you do not need SSR at all, remove the `ssr` option from the Laravel Vite plugin, delete `resources/js/ssr.ts`, and remove the `build:ssr` script from `package.json`.

## Production

Run the SSR server under a process manager such as Supervisor or systemd, and restart it after each frontend deployment. Inertia falls back to client-side rendering when the SSR service is unavailable.
