# Серверный рендеринг

Inertia SSR настроен и включён по умолчанию.

## Конфигурация

`config/inertia.php` читает настройки SSR из окружения:

```php
'ssr' => [
    'enabled' => (bool) env('INERTIA_SSR_ENABLED', true),
    'url' => env('INERTIA_SSR_URL', 'http://127.0.0.1:13714'),
    'ensure_bundle_exists' => (bool) env('INERTIA_SSR_ENSURE_BUNDLE_EXISTS', true),
],
```

`vite.config.ts` содержит `resources/js/ssr.ts` как SSR-точку входа, а `package.json` — скрипт `build:ssr`.

## Сборка и запуск

```bash
ddev npm run build:ssr
ddev artisan inertia:start-ssr
```

Сервер SSR по умолчанию слушает `127.0.0.1:13714`. Когда он запущен, первый визит страницы рендерится на сервере и гидрируется в браузере.

`resources/js/ssr.ts` регистрирует OpenVue с `theme: 'none'`, потому что стили OpenVue применяются на клиенте. Цветовой режим читается из cookie `colorScheme`, чтобы серверный рендер совпадал с клиентом. Настройка цветового режима описана в разделе [Темы оформления](/ru/features/theming).

## Отключение SSR

Установите значение и пересоберите фронтенд:

```dotenv
INERTIA_SSR_ENABLED=false
```

```bash
ddev npm run build
```

Если SSR не нужен совсем, удалите опцию `ssr` из плагина Laravel Vite, удалите `resources/js/ssr.ts` и уберите скрипт `build:ssr` из `package.json`.

## Продакшен

Запускайте SSR-сервер под менеджером процессов, например Supervisor или systemd, и перезапускайте его после каждого деплоя фронтенда. Inertia переключается на клиентский рендеринг, если SSR-сервис недоступен.
