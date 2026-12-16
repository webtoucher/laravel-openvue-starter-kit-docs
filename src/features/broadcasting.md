# Broadcasting

Broadcasting with Laravel Reverb is optional and can be enabled during installation. It adds a `/broadcasting` page where signed-in verified users see their browser ID, tab ID, and commands received in real time.

## Page and client identity

The page uses a signed browser cookie and a per-tab session token to authorize one global public channel and two private channels: the browser channel for all tabs of one browser and the tab channel for a single tab. Identity is loaded from `GET /broadcasting/identity`, and private channels are authorized by `POST /broadcasting/auth`.

The `useBroadcasting` composable creates the Laravel Echo connection to Reverb and listens for `command` events. Commands are delivered only while the page is open and are not stored.

## Sending commands

Use `app:broadcast` from the project environment:

```bash
ddev artisan app:broadcast ping
ddev artisan app:broadcast highlight --browser=<browser-id>
ddev artisan app:broadcast focus --tab=<tab-id> --payload='{"force":true}'
```

Without a target option, the command is sent to all clients. From application code, dispatch `App\Events\ServerCommand`, for example `ServerCommand::toBrowser($browserId, 'highlight', ['force' => true])` or `ServerCommand::toTab($tabId, 'focus')`. The event broadcasts as `command` with `{command, payload, sentAt}`.

Two command names have built-in behavior on the broadcasting page:

- `message` shows a toast with the `title`, `text`, and optional `severity` fields. Pass them with `--title`, `--text`, and `--severity`, or in the JSON payload. Available severities are `success`, `info`, `warn`, `error`, `secondary`, and `contrast`; the default is `info`, for example `app:broadcast message --title="Maintenance" --text="The application will restart shortly." --severity=warn --browser=<browser-id>`.
- `kick` logs the target user out and redirects them to the login page, for example `app:broadcast kick --tab=<tab-id>`.

Both commands support the same `--global`, `--browser`, and `--tab` targeting options.

## DDEV commands

Reverb runs as a DDEV daemon alongside Vite:

```bash
ddev reverb start
ddev reverb stop
ddev reverb restart
ddev reverb status
```

Without an action, `ddev reverb` shows the status. Follow the server output in the web container logs:

```bash
ddev logs -s web -f
```

## Production

Run Reverb under a process manager such as Supervisor or systemd and restart it after each deployment:

```bash
php artisan reverb:start --host=127.0.0.1 --port=8080
```

Proxy the public WebSocket endpoint to this port over TLS. Set `REVERB_APP_ID`, `REVERB_APP_KEY`, `REVERB_APP_SECRET`, `REVERB_HOST`, `REVERB_PORT`, `REVERB_SCHEME=https`, and `BROADCAST_CONNECTION=reverb`, then rebuild the frontend with matching `VITE_REVERB_*` values. See [Deployment](/development/deployment) and the [Laravel Reverb documentation](https://laravel.com/docs/13.x/reverb) for details.
