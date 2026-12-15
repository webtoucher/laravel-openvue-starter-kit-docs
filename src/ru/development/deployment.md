# Деплой

DDEV предназначен для локальной разработки. Для продакшена нужны PHP и PostgreSQL, веб-сервер с корнем `public`, Node.js для сборки фронтенда и менеджер процессов для очередей и SSR. Версии окружения, которые использует стартовый набор, перечислены в разделе [Разработка в DDEV](/ru/development/ddev).

## Сборка и миграции

```bash
composer install --no-dev --optimize-autoloader
npm ci
npm run build:ssr
php artisan migrate --force
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Если SSR не используется, выполните `npm run build` и установите `INERTIA_SSR_ENABLED=false`.

Чтобы не отдавать запросы недоразобранному приложению, оберните выкладку режимом обслуживания:

```bash
php artisan down --retry=60

composer install --no-dev --optimize-autoloader
npm ci
npm run build:ssr
php artisan migrate --force
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan view:cache

php artisan queue:restart
supervisorctl restart laravel-ssr

php artisan up
```

Перезапуски очереди и SSR заставляют воркеры загрузить новый код до возврата трафика. Если SSR не используется, пропустите перезапуск `laravel-ssr`.

## Окружение

Минимальный набор переменных:

```dotenv
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:your-generated-key
APP_URL=https://your-domain.example

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_DATABASE=your_database
DB_USERNAME=your_user
DB_PASSWORD=your_password

MAIL_MAILER=smtp
MAIL_HOST=your-mail-host
MAIL_PORT=587
MAIL_USERNAME=your-user
MAIL_PASSWORD=your-password
MAIL_FROM_ADDRESS=hello@your-domain.example

QUEUE_CONNECTION=database
SESSION_SECURE_COOKIE=true
INERTIA_SSR_ENABLED=true
```

Сгенерируйте ключ один раз командой `php artisan key:generate --force`, если `APP_KEY` пуст. Последующая смена ключа аннулирует активные сессии и зашифрованные данные.

После изменения переменных выполните `php artisan config:cache`.

## Права и обратный прокси

Пользователю веб-сервера нужен доступ на запись в `storage` и `bootstrap/cache`:

```bash
chown -R www-data:www-data storage bootstrap/cache
```

Если HTTPS завершается на обратном прокси, установите `SESSION_SECURE_COOKIE=true` и доверьте прокси в `bootstrap/app.php`:

```php
->withMiddleware(function (Middleware $middleware) {
    $middleware->trustProxies(at: '*');
    // ...
})
```

Без доверенного прокси Laravel видит обычный HTTP и подписывает ссылки подтверждения email с `http://`. Если приложение доступно из нескольких сетей, укажите диапазон IP-адресов прокси вместо `*`.

## Обработчик очереди

Держите обработчик очереди запущенным через Supervisor или systemd:

```ini
[program:laravel-queue]
command=php /var/www/app/artisan queue:work --sleep=3 --tries=3
user=www-data
autostart=true
autorestart=true
numprocs=1
stopwaitsecs=3600
redirect_stderr=true
stdout_logfile=/var/log/laravel-queue.log
```

Обработчики очереди держат код в памяти. После каждого деплоя выполняйте `php artisan queue:restart`, чтобы они загрузили новый код; Supervisor запустит их снова.

## Планировщик

Добавьте планировщик Laravel в cron:

```bash
* * * * * cd /var/www/app && php artisan schedule:run >> /dev/null 2>&1
```

## SSR-процесс

Запускайте SSR-сервер Inertia после каждого деплоя фронтенда или перезапускайте его через менеджер процессов (`supervisorctl restart laravel-ssr`):

```bash
php artisan inertia:start-ssr
```

Держите его под менеджером процессов, например Supervisor или systemd:

```ini
[program:laravel-ssr]
command=php /var/www/app/artisan inertia:start-ssr
user=www-data
autostart=true
autorestart=true
numprocs=1
stopwaitsecs=10
redirect_stderr=true
stdout_logfile=/var/log/laravel-ssr.log
```

По умолчанию SSR-сервер слушает `127.0.0.1:13714`. Если он недоступен, Inertia переключается на клиентский рендеринг.

## Веб-сервер

Направьте сайт на каталог `public` и передавайте запросы в `public/index.php`. Снаружи должен быть доступен только `public`; `.env`, `storage` и корень проекта остаются вне веб-корня.

Минимальный server-блок nginx:

```nginx
server {
    listen 80;
    server_name your-domain.example;
    root /var/www/app/public;

    index index.php;
    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ ^/index\.php(/|$) {
        fastcgi_pass 127.0.0.1:9000;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

Настройте `fastcgi_pass` под свой сокет или адрес PHP-FPM и отдавайте сайт по HTTPS с сертификатом для домена.

## Laravel Octane

Если проект использует Laravel Octane, запускайте RoadRunner под Supervisor или systemd и перезапускайте его при каждом деплое. Nginx должен отдавать файлы из `public` напрямую и проксировать динамические запросы на `127.0.0.1:8000` вместо PHP-FPM. См. раздел [Laravel Octane](/ru/features/octane).

## Broadcasting

Если проект использует Broadcasting, запускайте Laravel Reverb под Supervisor или systemd и перезапускайте его при каждом деплое. Проксируйте публичный WebSocket на `127.0.0.1:8080` по TLS. Укажите `REVERB_APP_ID`, `REVERB_APP_KEY`, `REVERB_APP_SECRET`, `REVERB_HOST`, `REVERB_PORT`, `REVERB_SCHEME=https` и `BROADCAST_CONNECTION=reverb`, затем пересоберите фронтенд с соответствующими значениями `VITE_REVERB_*`. См. разделы [Broadcasting](/ru/features/broadcasting) и [документацию Laravel Reverb](https://laravel.com/docs/13.x/reverb).
