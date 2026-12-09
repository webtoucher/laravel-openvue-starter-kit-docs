# Installation

## Requirements

- [DDEV](https://ddev.com/) with Docker or Podman
- Git

You do not need PHP, Composer, Node.js, or PostgreSQL installed on the host. DDEV provides PHP 8.6, Composer, Node.js 24, and PostgreSQL 18 inside the project containers.

## Clone the project

```bash
git clone git@github.com:webtoucher/laravel-openvue-starter-kit.git your-project-name
cd your-project-name
```

You can also create a new repository from the GitHub template or download a ZIP archive.

## Set up the application

```bash
ddev start
ddev composer install
cp .env.example .env
ddev artisan key:generate
ddev artisan migrate
ddev npm install
ddev npm run dev
```

The last command starts the Vite development server and must stay running while you work on the frontend.

## URLs

| Service | URL |
| --- | --- |
| Application | <https://laravel-openvue-starter-kit.ddev.site> |
| Mailpit | <https://laravel-openvue-starter-kit.ddev.site:8026> |
| Vite | <https://laravel-openvue-starter-kit.ddev.site:5173> |

If you rename the project or change the DDEV hostname, update `APP_URL`, `VITE_HOST_DOMAIN`, and `VITE_APP_PORT` in `.env` to match.

## Environment

The example environment file is already configured for DDEV:

```dotenv
APP_URL=https://laravel-openvue-starter-kit.ddev.site

DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=db
DB_USERNAME=db
DB_PASSWORD=db

VITE_APP_PORT=5173
VITE_HOST_DOMAIN=laravel-openvue-starter-kit.ddev.site
```

Keep `.env` out of version control. It contains the application key and any local credentials.

## Database

DDEV creates the main database from `.env`. The `post-start` hook in `.ddev/config.yaml` also creates a separate `testing` database, which is used by `phpunit.xml`.

```bash
ddev psql
ddev describe
```

## Mail

Mailpit captures outgoing mail. Open <https://laravel-openvue-starter-kit.ddev.site:8026> after triggering a password reset or email verification message.

## Next steps

- Read [Development with DDEV](/development/ddev) for the day-to-day workflow.
- Review [Authentication](/features/authentication) and [Two-factor authentication](/features/two-factor).
- See [TypeScript & data](/features/typescript) before changing shared Inertia props.
