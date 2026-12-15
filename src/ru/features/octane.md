# Laravel Octane

Laravel Octane с RoadRunner включается опционально при установке.

## Команды DDEV

Octane работает как демон DDEV рядом с Vite:

```bash
ddev octane start
ddev octane stop
ddev octane restart
ddev octane status
```

Без аргумента `ddev octane` показывает статус. Следить за выводом сервера можно в логах веб-контейнера:

```bash
ddev logs -s web -f
```

## Продакшен

Запускайте Octane под менеджером процессов, например Supervisor или systemd, и перезапускайте его при каждом деплое. Настройте Nginx на отдачу статики из `public` и проксирование остальных запросов на `127.0.0.1:8000`. Подробности см. в разделе [Деплой](/ru/development/deployment) и в [документации Laravel Octane](https://laravel.com/docs/13.x/octane).
