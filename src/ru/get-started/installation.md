# Установка

## Требования

- [DDEV](https://ddev.com/) с Docker или Podman
- Git

DDEV предоставляет PHP, Composer, Node.js и PostgreSQL внутри контейнеров. Устанавливать эти инструменты на хост не нужно.

## Создание проекта

```bash
git clone https://github.com/webtoucher/laravel-openvue-starter-kit.git your-project-name
cd your-project-name
```

Также можно создать репозиторий из GitHub-шаблона или скачать ZIP-архив.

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

Запускайте `ddev npm run dev` в отдельном терминале во время работы над фронтендом.

## Адреса

| Сервис | Адрес |
| --- | --- |
| Приложение | <https://laravel-openvue-starter-kit.ddev.site> |
| Mailpit | <https://laravel-openvue-starter-kit.ddev.site:8026> |
| Vite | <https://laravel-openvue-starter-kit.ddev.site:5173> |

## Проверка установки

1. Откройте <https://laravel-openvue-starter-kit.ddev.site>.
2. Зарегистрируйте пользователя.
3. Откройте Mailpit по адресу <https://laravel-openvue-starter-kit.ddev.site:8026> и найдите письмо для подтверждения email.
4. Перейдите по ссылке из письма; приложение перенаправит на `/dashboard`.

![Панель после входа](/screenshots/dashboard.png)

## Окружение

`.env.example` уже настроен для DDEV. Основные значения:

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

Файл `.env` содержит ключ приложения и локальные учётные данные и не попадает в репозиторий.

## Дальше

- [Разработка в DDEV](/ru/development/ddev)
- [Структура проекта](/ru/get-started/project-structure)
- [Добавление страницы](/ru/guide/add-a-page)
