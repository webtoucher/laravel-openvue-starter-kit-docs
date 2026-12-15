# Deployment

DDEV is for local development. A production server needs PHP and PostgreSQL, a web server with the document root set to `public`, Node.js for the frontend build, and a process manager for queues and SSR. [Development with DDEV](/development/ddev) lists the runtime versions used by the starter kit.

## Build and migrate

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

If you do not use SSR, run `npm run build` and set `INERTIA_SSR_ENABLED=false`.

To avoid serving requests from a half-deployed application, wrap the deployment in maintenance mode:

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

The queue and SSR restarts make workers load the new code before traffic returns. If you do not use SSR, omit the `laravel-ssr` restart.

## Environment

Set at least:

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

Generate the key once with `php artisan key:generate --force` if `APP_KEY` is empty. Changing it later invalidates existing sessions and encrypted data.

Run `php artisan config:cache` after changing environment values.

## Permissions and proxy

The web server user needs write access to `storage` and `bootstrap/cache`:

```bash
chown -R www-data:www-data storage bootstrap/cache
```

When HTTPS is terminated by a reverse proxy, set `SESSION_SECURE_COOKIE=true` and trust the proxy in `bootstrap/app.php`:

```php
->withMiddleware(function (Middleware $middleware) {
    $middleware->trustProxies(at: '*');
    // ...
})
```

Without trusted proxies Laravel sees plain HTTP and signs email verification URLs with `http://`. Use the proxy's IP range instead of `*` when the app is reachable from more than one network.

## Queue worker

Use Supervisor or systemd to keep a queue worker running:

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

Queue workers keep code in memory. Run `php artisan queue:restart` after each deployment so they load the new code; Supervisor starts the workers again.

## Scheduler

Add the Laravel scheduler to cron:

```bash
* * * * * cd /var/www/app && php artisan schedule:run >> /dev/null 2>&1
```

## SSR process

Start the Inertia SSR server after each frontend deployment, or restart it through the process manager (`supervisorctl restart laravel-ssr`):

```bash
php artisan inertia:start-ssr
```

Run it under a process manager such as Supervisor or systemd:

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

The SSR server listens on `127.0.0.1:13714` by default. If it is unavailable, Inertia falls back to client-side rendering.

## Web server

Point the site to the `public` directory and forward requests to `public/index.php`. Only `public` should be reachable from the network; `.env`, `storage`, and the project root stay outside the web root.

A minimal nginx server block:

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

Adjust `fastcgi_pass` to your PHP-FPM socket or address and serve the site over HTTPS with a certificate for the domain.

## Laravel Octane

If the project uses Laravel Octane, run RoadRunner under Supervisor or systemd and restart it on every deployment. Nginx should serve files from `public` directly and proxy dynamic requests to `127.0.0.1:8000` instead of using PHP-FPM. See [Laravel Octane](/features/octane).

## Broadcasting

If the project uses broadcasting, run Laravel Reverb under Supervisor or systemd and restart it on every deployment. Proxy the public WebSocket endpoint to `127.0.0.1:8080` over TLS. Set `REVERB_APP_ID`, `REVERB_APP_KEY`, `REVERB_APP_SECRET`, `REVERB_HOST`, `REVERB_PORT`, `REVERB_SCHEME=https`, and `BROADCAST_CONNECTION=reverb`, then rebuild the frontend with matching `VITE_REVERB_*` values. See [Broadcasting](/features/broadcasting) and the [Laravel Reverb documentation](https://laravel.com/docs/13.x/reverb).
