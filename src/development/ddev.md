# Development with DDEV

DDEV replaces the Docker Compose and Laravel Sail setup from the upstream starter kit. Project configuration lives in `.ddev/config.yaml`.

## What DDEV provides

| Service | Configuration |
| --- | --- |
| Web server | nginx-fpm |
| PHP | 8.6 |
| Database | PostgreSQL 18 |
| Node.js | 24 |
| Composer | 2 |
| Vite | Exposed on ports 5172 (HTTP) and 5173 (HTTPS) |
| Mailpit | Exposed on port 8026 (HTTPS) |

The project root is the DDEV project root, and the web document root is `public`.

## Daily commands

```bash
ddev start
ddev stop
ddev restart
ddev describe
ddev ssh
ddev logs
```

Run project commands through DDEV so they execute inside the correct container:

```bash
ddev composer install
ddev artisan migrate
ddev npm install
ddev npm run dev
```

Use `ddev exec` for binaries that are not wrapped by a Composer or npm script:

```bash
ddev exec vendor/bin/pint
```

## Frontend development

Start Vite in a separate terminal:

```bash
ddev npm run dev
```

The browser connects to Vite through the DDEV router over HTTPS. HMR therefore uses `wss`, which is why `vite.config.ts` selects the protocol from `APP_URL`. If you change the project hostname, update `VITE_HOST_DOMAIN` in `.env`; if you change the exposed Vite port, update both `VITE_APP_PORT` and the `web_extra_exposed_ports` entry in `.ddev/config.yaml`.

For a combined development process that runs the queue listener, log viewer, Vite, and the TypeScript transformer, use:

```bash
ddev composer dev
```

## Quality checks

| Command | Purpose |
| --- | --- |
| `ddev composer test` | Run the PHPUnit suite |
| `ddev composer analyse` | Run PHPStan level 8 |
| `ddev exec vendor/bin/pint` | Format PHP code |
| `ddev npm run typecheck` | Run `vue-tsc` |
| `ddev npm run lint` | Run ESLint and apply fixes |
| `ddev npm run build` | Build production frontend assets |
| `ddev npm run build:ssr` | Build client and SSR bundles |

## Database access

```bash
ddev psql
ddev describe
```

The testing database is created automatically by the DDEV `post-start` hook. Tests use the `testing` database configured in `phpunit.xml`, so they do not touch your development data.

## Mailpit

DDEV routes Mailpit to <https://laravel-openvue-starter-kit.ddev.site:8026>. Password reset and email verification messages appear there.
