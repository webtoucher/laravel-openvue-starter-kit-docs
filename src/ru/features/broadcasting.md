# Broadcasting

Broadcasting на Laravel Reverb включается опционально при установке. Он добавляет страницу `/broadcasting`, где авторизованные пользователи с подтверждённым email видят ID браузера, ID вкладки и команды, полученные в реальном времени.

## Страница и идентификаторы клиента

Страница использует подписанную cookie браузера и токен вкладки для авторизации глобального публичного канала и двух приватных каналов: канала браузера для всех вкладок одного браузера и канала вкладки для одной вкладки. Идентификаторы загружаются через `GET /broadcasting/identity`, приватные каналы авторизуются через `POST /broadcasting/auth`.

Композабл `useBroadcasting` создаёт подключение Laravel Echo к Reverb и слушает события `command`. Команды доставляются, только пока страница открыта, и не сохраняются.

## Отправка команд

Используйте `app:broadcast` в окружении проекта:

```bash
ddev artisan app:broadcast ping
ddev artisan app:broadcast highlight --browser=<browser-id>
ddev artisan app:broadcast focus --tab=<tab-id> --payload='{"force":true}'
```

Без параметра получателя команда отправляется всем клиентам. Из кода приложения отправляйте событие `App\Events\ServerCommand`, например `ServerCommand::toBrowser($browserId, 'highlight', ['force' => true])` или `ServerCommand::toTab($tabId, 'focus')`. Событие транслируется как `command` с данными `{command, payload, sentAt}`.

У двух имён команд есть встроенное поведение на странице broadcasting:

- `message` показывает тост с полями `title`, `text` и необязательным `severity`. Передайте их через `--title`, `--text` и `--severity` или в JSON-payload. Доступные типы: `success`, `info`, `warn`, `error`, `secondary` и `contrast`; по умолчанию используется `info`, например `app:broadcast message --title="Maintenance" --text="The application will restart shortly." --severity=warn --browser=<browser-id>`.
- `kick` разлогинивает получателя и перенаправляет его на страницу входа, например `app:broadcast kick --tab=<tab-id>`.

Обе команды поддерживают те же параметры получателя `--global`, `--browser` и `--tab`.

## Команды DDEV

Reverb работает как демон DDEV рядом с Vite:

```bash
ddev reverb start
ddev reverb stop
ddev reverb restart
ddev reverb status
```

Без аргумента `ddev reverb` показывает статус. Следить за выводом сервера можно в логах веб-контейнера:

```bash
ddev logs -s web -f
```

## Продакшен

Запускайте Reverb под менеджером процессов, например Supervisor или systemd, и перезапускайте его при каждом деплое:

```bash
php artisan reverb:start --host=127.0.0.1 --port=8080
```

Проксируйте публичный WebSocket на этот порт по TLS. Укажите `REVERB_APP_ID`, `REVERB_APP_KEY`, `REVERB_APP_SECRET`, `REVERB_HOST`, `REVERB_PORT`, `REVERB_SCHEME=https` и `BROADCAST_CONNECTION=reverb`, затем пересоберите фронтенд с соответствующими значениями `VITE_REVERB_*`. Подробности см. в разделе [Деплой](/ru/development/deployment) и в [документации Laravel Reverb](https://laravel.com/docs/13.x/reverb).
