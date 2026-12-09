# Project structure

The project follows the standard Laravel layout. Most application work happens in `app`, `resources/js`, `routes`, and `tests`.

```text
app/
  Actions/Fortify/             User creation and password reset actions
  Data/                        Typed payloads shared with the frontend
  Http/Controllers/Settings/   Profile, password, and two-factor controllers
  Http/Middleware/             Inertia shared props
  Models/                      Eloquent models
  Providers/                   Fortify, TypeScript, and application providers
config/                        Laravel, Fortify, Inertia, and error configuration
database/                      Migrations, factories, and seeders
resources/
  js/
    components/                Shared Vue components and Inertia menu wrappers
    composables/               Theme, layout, SSR storage, and pagination helpers
    layouts/                   Application, guest, and settings layouts
    pages/                     Inertia pages
    theme/                     OpenVue presets and global pass-through options
    types/                     Shared types and generated declarations
    app.ts, ssr.ts             Client and SSR entry points
  views/app.blade.php          Inertia root template
routes/
  web.php                      Public and authenticated application routes
  settings.php                 Account settings routes
  console.php                  Console routes
tests/
  Feature/                     HTTP and authentication tests
  Unit/                        Unit tests
.ddev/                         DDEV configuration
```

## Generated files

`resources/js/types/generated.d.ts` and `resources/js/utils/route.ts` are generated. Change the source Data classes or routes, then run:

```bash
ddev artisan typescript:transform
```

## Where to add code

- Add a new page under `resources/js/pages`.
- Add a controller under `app/Http/Controllers`.
- Add a typed response object under `app/Data`.
- Register routes in `routes/web.php` or `routes/settings.php`.
- Add navigation items in `resources/js/composables/useAppLayout.ts`.

The end-to-end flow is described in [Add a page](/guide/add-a-page).
