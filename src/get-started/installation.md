# Installation

## Requirements

- [DDEV](https://ddev.com/) with Docker or Podman
- Git

DDEV provides PHP, Composer, Node.js, and PostgreSQL inside the project containers. You do not need these tools on the host.

## Create the project

```bash
git clone https://github.com/webtoucher/laravel-openvue-starter-kit.git your-project-name
cd your-project-name
```

You can also create a repository from the GitHub template or download a ZIP archive.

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

Run `ddev npm run dev` in a separate terminal while you work on the frontend.

## URLs

| Service | URL |
| --- | --- |
| Application | <https://laravel-openvue-starter-kit.ddev.site> |
| Mailpit | <https://laravel-openvue-starter-kit.ddev.site:8026> |
| Vite | <https://laravel-openvue-starter-kit.ddev.site:5173> |

## Verify the setup

1. Open <https://laravel-openvue-starter-kit.ddev.site>.
2. Register a user.
3. Open Mailpit at <https://laravel-openvue-starter-kit.ddev.site:8026> and find the verification email.
4. Follow the link in the email; the application redirects to `/dashboard`.

![Dashboard after signing in](/screenshots/dashboard.png)

## Environment

`.env.example` is configured for DDEV. The important values are:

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

`.env` contains the application key and local credentials and is not committed.

## Next steps

- [Development with DDEV](/development/ddev)
- [Project structure](/get-started/project-structure)
- [Add a page](/guide/add-a-page)
