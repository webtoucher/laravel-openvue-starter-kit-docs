# Common issues

## Vite assets do not load

Check that the Vite daemon is running and that `APP_URL` matches the DDEV hostname:

```bash
ddev vite status
ddev vite restart
```

If the hostname changed, update `VITE_HOST_DOMAIN` in `.env` and restart DDEV. Check the Vite output in `ddev logs -s web -f`.

The browser loads Vite over HTTPS. HMR uses `wss`, and the protocol is selected from `APP_URL` in `vite.config.ts`.

## DDEV reports a certificate error

Install DDEV's local certificates and restart the project:

```bash
mkcert -install
ddev restart
```

## A port is already in use

The application uses ports 5172 and 5173 for Vite and 8025 and 8026 for Mailpit. If another project occupies them, change the exposed ports in `.ddev/config.yaml` and update `VITE_APP_PORT` in `.env`.

## Email does not arrive

Open Mailpit at <https://laravel-openvue-starter-kit.ddev.site:8026>. If messages are missing, check `MAIL_*` values in `.env` and run `ddev artisan config:clear`.

## Vite manifest not found

Build the frontend or restart the development server:

```bash
ddev npm run build
# or
ddev vite restart
```

## SSR page returns an error

Build the SSR bundle and start the SSR server:

```bash
ddev npm run build:ssr
ddev artisan inertia:start-ssr
```

Check that nothing else is using port 13714. See [Server-side rendering](/features/ssr).

## Octane returns 502 Bad Gateway

Check that the RoadRunner daemon is running and inspect its output:

```bash
ddev octane status
ddev octane restart
ddev logs -s web -f
```

See [Laravel Octane](/features/octane).
