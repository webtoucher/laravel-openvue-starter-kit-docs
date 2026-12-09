# Серверный рендеринг

Inertia SSR настроен и включён по умолчанию.

## Как это настроено

`config/inertia.php` включает SSR, если `INERTIA_SSR_ENABLED` не равен false:

```php
'ssr' => [
    'enabled' => (bool) env('INERTIA_SSR_ENABLED', true),
    'url' => env('INERTIA_SSR_URL', 'http://127.0.0.1:13714'),
    'ensure_bundle_exists' => (bool) env('INERTIA_SSR_ENSURE_BUNDLE_EXISTS', true),
],
```

`vite.config.ts` включает `resources/js/ssr.ts` как SSR-точку входа, а `package.json` содержит скрипт `build:ssr`.

## Сборка и запуск

```bash
ddev npm run build:ssr
ddev artisan inertia:start-ssr
```

Сервер Inertia SSR по умолчанию слушает `127.0.0.1:13714`. Когда сервер запущен, первый визит страницы рендерится на сервере и гидрируется в браузере.

`resources/js/ssr.ts` регистрирует OpenVue с `theme: 'none'`, потому что OpenVue не рендерит стили компонентов во время SSR. Настоящая тема применяется на клиенте во время гидратации. Цветовой режим читается из cookie `colorScheme`, чтобы серверный рендер совпадал с клиентом.

## Отключение SSR

Чтобы работать как клиентское Inertia SPA, установите:

```dotenv
INERTIA_SSR_ENABLED=false
```

Если SSR-точка входа вообще не нужна, можно также удалить опцию `ssr` из плагина Laravel Vite, удалить `resources/js/ssr.ts` и убрать скрипт `build:ssr` из `package.json`.

Inertia переключается на клиентский рендеринг, если SSR-сервис недоступен. В production запускайте SSR-сервер под менеджером процессов, например Supervisor или systemd, и перезапускайте его после деплоя фронтенда.

## Когда использовать SSR

SSR улучшает первую отрисовку и SEO для публичных страниц. Внутренние дашборды и аутентифицированные приложения обычно могут работать без него. Тестируйте оба режима после изменения общих пропсов, обработки цветового режима или тем OpenVue.
