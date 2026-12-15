# Development with DDEV

DDEV runs the application, database, Node.js, Vite, and Mailpit in containers. When Laravel Octane is enabled, RoadRunner also runs as a daemon; when broadcasting is enabled, Laravel Reverb runs as a daemon. Project configuration lives in `.ddev/config.yaml`.

## Services

- nginx-fpm with PHP 8.6
- PostgreSQL 18
- Node.js 24 and Composer 2
- Vite on HTTPS port 5173
- Mailpit on HTTPS port 8026
- Reverb on HTTPS port 8082 when broadcasting is enabled

The document root is `public`.

## Daily commands

```bash
ddev start
ddev stop
ddev restart
ddev describe
ddev ssh
ddev logs
```

Run project commands through DDEV:

```bash
ddev composer install
ddev artisan migrate
ddev npm install
ddev vite status
ddev octane status
ddev reverb status
ddev exec vendor/bin/pint
```

## Frontend development

Vite runs as a DDEV daemon and starts automatically after `ddev npm install`. It waits for `.env` and the Vite binary before starting.

Control the daemon with:

```bash
ddev vite start
ddev vite stop
ddev vite restart
ddev vite status
```

Without an action, `ddev vite` shows the status. Restart Vite after changing `vite.config.ts` or the Vite-related values in `.env`.

Follow the Vite, Octane, and Reverb output in the web container logs:

```bash
ddev logs -s web -f
```

Vite is exposed through the DDEV router over HTTPS, so HMR uses `wss`. The protocol is selected from `APP_URL` in `vite.config.ts`. `VITE_HOST_DOMAIN` defaults to `${DDEV_PROJECT}.ddev.site`, so it follows the DDEV project name; override it in `.env` if you use a custom hostname. If you change the Vite port, update `VITE_APP_PORT` and the `web_extra_exposed_ports` entry in `.ddev/config.yaml`.

To run the queue listener, the log viewer, and the TypeScript transformer together (Vite keeps running as a daemon):

```bash
ddev composer dev
```

## Laravel Octane

When Octane is enabled during installation, it runs as a DDEV daemon alongside Vite. Control it with:

```bash
ddev octane start
ddev octane stop
ddev octane restart
ddev octane status
```

Without an action, `ddev octane` shows the status. See [Laravel Octane](/features/octane) for production notes.

## Broadcasting

When broadcasting is enabled during installation, Laravel Reverb runs as a DDEV daemon alongside Vite and Octane. Control it with:

```bash
ddev reverb start
ddev reverb stop
ddev reverb restart
ddev reverb status
```

Without an action, `ddev reverb` shows the status. See [Broadcasting](/features/broadcasting) for usage and production notes.

## Quality checks

```bash
ddev composer test        # PHPUnit
ddev composer analyse     # PHPStan
ddev exec vendor/bin/pint # PHP formatting
ddev npm run typecheck    # vue-tsc
ddev npm run lint         # ESLint
ddev npm run build        # production assets
ddev npm run build:ssr    # client and SSR bundles
```

## Database

```bash
ddev psql
```

The `testing` database is created by the DDEV `post-start` hook and is used by `phpunit.xml`.
