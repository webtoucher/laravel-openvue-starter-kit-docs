# Laravel Octane

Laravel Octane with RoadRunner is optional and can be enabled during installation.

## DDEV commands

Octane runs as a DDEV daemon alongside Vite:

```bash
ddev octane start
ddev octane stop
ddev octane restart
ddev octane status
```

Without an action, `ddev octane` shows the status. Follow the server output in the web container logs:

```bash
ddev logs -s web -f
```

## Production

Run Octane under a process manager such as Supervisor or systemd and restart it after each deployment. Configure Nginx to serve static files from `public` and proxy other requests to `127.0.0.1:8000`. See [Deployment](/development/deployment) and the [Laravel Octane documentation](https://laravel.com/docs/13.x/octane) for details.
