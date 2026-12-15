# Разработка в DDEV

DDEV запускает приложение, базу данных, Node.js, Vite и Mailpit в контейнерах. Если включён Laravel Octane, также работает демон RoadRunner; если включён Broadcasting, работает демон Laravel Reverb. Конфигурация проекта находится в `.ddev/config.yaml`.

## Сервисы

- nginx-fpm с PHP 8.6
- PostgreSQL 18
- Node.js 24 и Composer 2
- Vite на HTTPS-порту 5173
- Mailpit на HTTPS-порту 8026
- Reverb на HTTPS-порту 8082 при включённом Broadcasting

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
ddev vite status
ddev octane status
ddev reverb status
ddev exec vendor/bin/pint
```

## Работа с фронтендом

Vite работает как демон DDEV и запускается автоматически после `ddev npm install`. Перед запуском он ждёт появления `.env` и исполняемого файла Vite.

Управляйте демоном командами:

```bash
ddev vite start
ddev vite stop
ddev vite restart
ddev vite status
```

Без аргумента `ddev vite` показывает статус. Перезапустите Vite после изменения `vite.config.ts` или значений Vite в `.env`.

Следить за выводом Vite, Octane и Reverb можно в логах веб-контейнера:

```bash
ddev logs -s web -f
```

Vite доступен через роутер DDEV по HTTPS, поэтому HMR использует `wss`. Протокол выбирается из `APP_URL` в `vite.config.ts`. `VITE_HOST_DOMAIN` по умолчанию равен `${DDEV_PROJECT}.ddev.site` и следует за именем проекта DDEV; переопределите его в `.env`, если используете собственное имя хоста. Если меняете порт Vite, обновите `VITE_APP_PORT` и запись `web_extra_exposed_ports` в `.ddev/config.yaml`.

Чтобы одновременно запустить обработчик очереди, просмотр логов и TypeScript-трансформер (Vite продолжает работать как демон):

```bash
ddev composer dev
```

## Laravel Octane

Если Octane включён при установке, он работает как демон DDEV рядом с Vite. Управляйте им командами:

```bash
ddev octane start
ddev octane stop
ddev octane restart
ddev octane status
```

Без аргумента `ddev octane` показывает статус. Заметки о продакшене см. в разделе [Laravel Octane](/ru/features/octane).

## Broadcasting

Если Broadcasting включён при установке, Laravel Reverb работает как демон DDEV рядом с Vite и Octane. Управляйте им командами:

```bash
ddev reverb start
ddev reverb stop
ddev reverb restart
ddev reverb status
```

Без аргумента `ddev reverb` показывает статус. Использование и заметки о продакшене см. в разделе [Broadcasting](/ru/features/broadcasting).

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
