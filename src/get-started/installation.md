# Installation

## Requirements

- [DDEV](https://ddev.com/) 1.25.6 or newer with Docker or Podman
- PHP and Composer 2 on the host (optional; only for the host unpack flow)

DDEV provides PHP 8.6, Composer, Node.js, and PostgreSQL 18 inside the project containers. The host unpack flow uses Composer only to download the files; any PHP version supported by Composer works because platform requirements are ignored on the host.

## Create the project

The recommended flow unpacks the starter kit with Composer on the host and installs all dependencies inside DDEV:

```bash
composer create-project \
  --no-install --no-scripts --ignore-platform-reqs \
  webtoucher/laravel-openvue-starter-kit your-project-name
cd your-project-name
```

If Composer is not installed on the host, let DDEV create the project instead:

```bash
mkdir your-project-name && cd your-project-name
ddev config --project-type=laravel --docroot=public --php-version=8.6 --database=postgres:18
ddev composer create-project webtoucher/laravel-openvue-starter-kit .
ddev restart
```

## Set up the application

For the host unpack flow:

```bash
ddev start
cp .env.example .env
ddev composer install
ddev artisan key:generate
ddev artisan app:install
ddev npm install
ddev restart
```

For the DDEV-only flow, `.env` and the application key are created by `composer create-project`, so continue with:

```bash
ddev artisan app:install
ddev npm install
ddev restart
```

Vite starts automatically as a DDEV daemon once the npm dependencies are installed. Run `ddev restart` after installation so DDEV applies the installer configuration and starts the application, Vite, and any enabled optional services. Restart Vite with `ddev vite restart` after changing `vite.config.ts` or the Vite-related values in `.env`.

## Optional features

`app:install` asks which optional parts to enable. Use flags to skip the prompts, for example in CI:

```bash
ddev artisan app:install --examples --redis --redis-usage=cache,queue --octane --broadcasting --no-migrate --no-interaction
```

| Option | Description |
| --- | --- |
| `--examples` / `--no-examples` | Install example component pages, routes, and tests |
| `--redis` / `--no-redis` | Configure Redis |
| `--redis-usage=cache,queue,sessions` | Redis features to enable; implies `--redis` |
| `--font-subsets=latin,cyrillic` | Inter font subsets to load |
| `--octane` / `--no-octane` | Configure Laravel Octane with RoadRunner |
| `--broadcasting` / `--no-broadcasting` | Configure broadcasting with Laravel Reverb |
| `--migrate` / `--no-migrate` | Run database migrations |
| `--force` | Overwrite existing example files, Redis, Octane, and broadcasting configuration |

Without flags, the installer uses these defaults: no example pages, the `latin` Inter subset, no Redis, no Octane, no broadcasting, and migrations enabled. When Redis is enabled in DDEV, the installer copies the Redis compose file and asks you to run `ddev restart`. The installer adds `predis/predis` to the project only when Redis is enabled. Restart DDEV after enabling Octane or broadcasting as well. See [Laravel Octane](/features/octane) and [Broadcasting](/features/broadcasting).

## URLs

| Service | URL |
| --- | --- |
| Application | `https://<project>.ddev.site` |
| Mailpit | `https://<project>.ddev.site:8026` |
| Vite | `https://<project>.ddev.site:5173` |

`<project>` is the DDEV project name, which defaults to the directory name.

## Verify the setup

1. Open `https://<project>.ddev.site`.
2. Register a user.
3. Open Mailpit at `https://<project>.ddev.site:8026` and find the verification email.
4. Follow the link in the email; the application redirects to `/dashboard`.

![Dashboard after signing in](/screenshots/dashboard.png)

## Environment

`.env.example` is configured for DDEV and derives the hostname from the DDEV project name. The important values are:

```dotenv
APP_URL=https://${DDEV_PROJECT}.ddev.site

DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=db
DB_USERNAME=db
DB_PASSWORD=db

VITE_APP_PORT=5173
VITE_HOST_DOMAIN=${DDEV_PROJECT}.ddev.site

STARTER_KIT_FONT_SUBSETS=latin
```

`.env` contains the application key and local credentials and is not committed.

## Next steps

- [Development with DDEV](/development/ddev)
- [Project structure](/get-started/project-structure)
- [Add a page](/guide/add-a-page)
