# Установка

## Требования

- [DDEV](https://ddev.com/) с Docker или Podman
- Git

PHP, Composer, Node.js и PostgreSQL на хосте не нужны. DDEV предоставляет PHP 8.6, Composer, Node.js 24 и PostgreSQL 18 внутри контейнеров проекта.

## Клонирование проекта

```bash
git clone git@github.com:webtoucher/laravel-openvue-starter-kit.git your-project-name
cd your-project-name
```

Также можно создать новый репозиторий из шаблона GitHub или скачать ZIP-архив.

## Настройка приложения

```bash
ddev start
ddev composer install
cp .env.example .env
ddev artisan key:generate
ddev artisan migrate
ddev npm install
ddev npm run dev
```

Последняя команда запускает сервер разработки Vite. Пока вы работаете с фронтендом, он должен оставаться запущенным.

## URL-адреса

| Сервис | URL |
| --- | --- |
| Приложение | <https://laravel-openvue-starter-kit.ddev.site> |
| Mailpit | <https://laravel-openvue-starter-kit.ddev.site:8026> |
| Vite | <https://laravel-openvue-starter-kit.ddev.site:5173> |

Если вы переименуете проект или измените hostname DDEV, обновите `APP_URL`, `VITE_HOST_DOMAIN` и `VITE_APP_PORT` в `.env`.

## Окружение

Пример окружения уже настроен для DDEV:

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

Не добавляйте `.env` в систему контроля версий. В нём хранится ключ приложения и локальные учётные данные.

## База данных

Основная база создаётся DDEV на основе `.env`. Хук `post-start` в `.ddev/config.yaml` также создаёт отдельную базу `testing`, которую использует `phpunit.xml`.

```bash
ddev psql
ddev describe
```

## Почта

Mailpit перехватывает исходящие письма. Откройте <https://laravel-openvue-starter-kit.ddev.site:8026> после сброса пароля или отправки письма для подтверждения email.

## Что дальше

- Изучите [Разработку в DDEV](/ru/development/ddev) для повседневного рабочего процесса.
- Прочитайте про [аутентификацию](/ru/features/authentication) и [двухфакторную аутентификацию](/ru/features/two-factor).
- Перед изменением общих пропсов Inertia загляните в [TypeScript и данные](/ru/features/typescript).
