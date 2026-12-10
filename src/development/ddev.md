# Development with DDEV

DDEV runs the application, database, Node.js, Vite, and Mailpit in containers. Project configuration lives in `.ddev/config.yaml`.

## Services

- nginx-fpm with PHP 8.6
- PostgreSQL 18
- Node.js 24 and Composer 2
- Vite on HTTPS port 5173
- Mailpit on HTTPS port 8026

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
ddev npm run dev
ddev exec vendor/bin/pint
```

## Frontend development

Run Vite in a separate terminal:

```bash
ddev npm run dev
```

Vite is exposed through the DDEV router over HTTPS, so HMR uses `wss`. The protocol is selected from `APP_URL` in `vite.config.ts`. `VITE_HOST_DOMAIN` defaults to `${DDEV_PROJECT}.ddev.site`, so it follows the DDEV project name; override it in `.env` if you use a custom hostname. If you change the Vite port, update `VITE_APP_PORT` and the `web_extra_exposed_ports` entry in `.ddev/config.yaml`.

To run Vite, the queue listener, the log viewer, and the TypeScript transformer together:

```bash
ddev composer dev
```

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
