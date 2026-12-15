# Частые проблемы

## Не загружаются ассеты Vite

Проверьте, что демон Vite запущен и `APP_URL` совпадает с именем хоста DDEV:

```bash
ddev vite status
ddev vite restart
```

Если имя хоста изменилось, обновите `VITE_HOST_DOMAIN` в `.env` и перезапустите DDEV. Вывод Vite смотрите в `ddev logs -s web -f`.

Браузер загружает Vite по HTTPS. HMR использует `wss`, а протокол выбирается из `APP_URL` в `vite.config.ts`.

## DDEV сообщает об ошибке сертификата

Установите локальные сертификаты DDEV и перезапустите проект:

```bash
mkcert -install
ddev restart
```

## Порт уже занят

Приложение использует порты 5172 и 5173 для Vite и 8025 и 8026 для Mailpit. Если их занимает другой проект, измените открытые порты в `.ddev/config.yaml` и обновите `VITE_APP_PORT` в `.env`.

## Не приходит почта

Откройте Mailpit по адресу <https://laravel-openvue-starter-kit.ddev.site:8026>. Если писем нет, проверьте значения `MAIL_*` в `.env` и выполните `ddev artisan config:clear`.

## Vite manifest not found

Соберите фронтенд или перезапустите сервер разработки:

```bash
ddev npm run build
# или
ddev vite restart
```

## Страница с SSR возвращает ошибку

Соберите SSR-бандл и запустите SSR-сервер:

```bash
ddev npm run build:ssr
ddev artisan inertia:start-ssr
```

Проверьте, что порт 13714 никем не занят. См. раздел [Серверный рендеринг](/ru/features/ssr).

## Octane возвращает 502 Bad Gateway

Проверьте, что демон RoadRunner запущен, и посмотрите его вывод:

```bash
ddev octane status
ddev octane restart
ddev logs -s web -f
```

См. раздел [Laravel Octane](/ru/features/octane).
