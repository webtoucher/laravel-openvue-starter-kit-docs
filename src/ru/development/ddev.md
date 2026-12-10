# Разработка в DDEV

DDEV запускает приложение, базу данных, Node.js, Vite и Mailpit в контейнерах. Конфигурация проекта находится в `.ddev/config.yaml`.

## Сервисы

- nginx-fpm с PHP 8.6
- PostgreSQL 18
- Node.js 24 и Composer 2
- Vite на HTTPS-порту 5173
- Mailpit на HTTPS-порту 8026

Корень сайта — `public`.

## Ежедневные команды

```bash
ddev start
ddev stop
ddev restart
ddev describe
ddev ssh
ddev logs
```

Команды проекта выполняйте через DDEV:

```bash
ddev composer install
ddev artisan migrate
ddev npm install
ddev npm run dev
ddev exec vendor/bin/pint
```

## Работа с фронтендом

Запустите Vite в отдельном терминале:

```bash
ddev npm run dev
```

Vite доступен через роутер DDEV по HTTPS, поэтому HMR использует `wss`. Протокол выбирается из `APP_URL` в `vite.config.ts`. `VITE_HOST_DOMAIN` по умолчанию равен `${DDEV_PROJECT}.ddev.site` и следует за именем проекта DDEV; переопределите его в `.env`, если используете собственное имя хоста. Если меняете порт Vite, обновите `VITE_APP_PORT` и запись `web_extra_exposed_ports` в `.ddev/config.yaml`.

Чтобы одновременно запустить Vite, обработчик очереди, просмотр логов и TypeScript-трансформер:

```bash
ddev composer dev
```

## Проверки качества

```bash
ddev composer test        # PHPUnit
ddev composer analyse     # PHPStan
ddev exec vendor/bin/pint # форматирование PHP
ddev npm run typecheck    # vue-tsc
ddev npm run lint         # ESLint
ddev npm run build        # production-сборка
ddev npm run build:ssr    # клиентская и SSR-сборка
```

## База данных

```bash
ddev psql
```

База `testing` создаётся хуком `post-start` в DDEV и используется в `phpunit.xml`.
