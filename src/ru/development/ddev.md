# Разработка в DDEV

DDEV заменяет Docker Compose и Laravel Sail из апстрима. Конфигурация проекта находится в `.ddev/config.yaml`.

## Что предоставляет DDEV

| Сервис | Конфигурация |
| --- | --- |
| Веб-сервер | nginx-fpm |
| PHP | 8.6 |
| База данных | PostgreSQL 18 |
| Node.js | 24 |
| Composer | 2 |
| Vite | Порты 5172 (HTTP) и 5173 (HTTPS) |
| Mailpit | Порт 8026 (HTTPS) |

Корень проекта совпадает с корнем DDEV-проекта, а документ-рут веб-сервера — `public`.

## Ежедневные команды

```bash
ddev start
ddev stop
ddev restart
ddev describe
ddev ssh
ddev logs
```

Запускайте команды проекта через DDEV, чтобы они выполнялись в нужном контейнере:

```bash
ddev composer install
ddev artisan migrate
ddev npm install
ddev npm run dev
```

Для бинарников, которые не обёрнуты скриптом Composer или npm, используйте `ddev exec`:

```bash
ddev exec vendor/bin/pint
```

## Разработка фронтенда

Запустите Vite в отдельном терминале:

```bash
ddev npm run dev
```

Браузер подключается к Vite через роутер DDEV по HTTPS. Поэтому HMR использует `wss`, а `vite.config.ts` выбирает протокол на основе `APP_URL`. Если вы измените hostname проекта, обновите `VITE_HOST_DOMAIN` в `.env`. Если измените порт Vite, обновите и `VITE_APP_PORT`, и запись `web_extra_exposed_ports` в `.ddev/config.yaml`.

Для общего процесса разработки, который запускает обработчик очереди, просмотр логов, Vite и трансформер TypeScript, используйте:

```bash
ddev composer dev
```

## Проверки качества

| Команда | Назначение |
| --- | --- |
| `ddev composer test` | Запуск PHPUnit |
| `ddev composer analyse` | PHPStan уровня 8 |
| `ddev exec vendor/bin/pint` | Форматирование PHP |
| `ddev npm run typecheck` | Проверка `vue-tsc` |
| `ddev npm run lint` | ESLint с автоисправлением |
| `ddev npm run build` | Сборка production-ассетов |
| `ddev npm run build:ssr` | Сборка клиентского и SSR-бандлов |

## Доступ к базе данных

```bash
ddev psql
ddev describe
```

Тестовая база создаётся автоматически хуком `post-start` в DDEV. Тесты используют базу `testing` из `phpunit.xml` и не затрагивают данные разработки.

## Mailpit

DDEV открывает Mailpit по адресу <https://laravel-openvue-starter-kit.ddev.site:8026>. Письма для сброса пароля и подтверждения email появляются там.
