# Customization

## Rename the project

Change the project name:

```bash
ddev config --project-name=your-project-name
ddev restart
```

The command updates `name` in `.ddev/config.yaml`, and the project hostname becomes `your-project-name.ddev.site`. The old project stays in `ddev list` under its previous name, and the database volume keeps the old name. Remove the stale entry:

```bash
ddev stop --unlist your-old-project-name
```

Existing database contents are not moved to the new project name. Export and import the database if you need to keep the data.

Then update the hostname and application name in `.env`:

```dotenv
APP_NAME="Your Application"
APP_URL=https://your-project-name.ddev.site
VITE_HOST_DOMAIN=your-project-name.ddev.site
```

Restart DDEV after changing the hostname:

```bash
ddev restart
```

## Disable registration

Remove `Features::registration()` from the `features` array in `config/fortify.php`. The login page receives `canRegister` from `FortifyServiceProvider` and hides the registration link.

## Disable two-factor authentication

Remove `Features::twoFactorAuthentication()` from `config/fortify.php`, then remove the two-factor settings route from `routes/settings.php` and its navigation item from the settings page.

## Remove demo pages

The `/` and `/dashboard` routes are defined in `routes/web.php`. Replace them with your application's home and dashboard pages.

`config/fortify.php` redirects authenticated users to `/dashboard` through the `home` option. Update it if you remove that route.

## Application localization

The application interface is currently English-only. Laravel's locale is configured through `APP_LOCALE` and `APP_FALLBACK_LOCALE`; add translation files under `lang/` and replace hard-coded interface strings in Vue components when you need another locale.

## Change the Inter font subsets

Inter loads only the `latin` subset by default. Set `STARTER_KIT_FONT_SUBSETS` in `.env` to a comma-separated list of Google Fonts subsets (`latin`, `latin-ext`, `cyrillic`, `cyrillic-ext`, `greek`, `greek-ext`, `vietnamese`) and restart Vite:

```dotenv
STARTER_KIT_FONT_SUBSETS=latin,cyrillic
```

```bash
ddev vite restart
```

`ddev artisan app:install` also asks which subsets to include; pass `--font-subsets=latin,cyrillic` to skip the prompt.

## Adjust the default layout

`resources/js/layouts/AppLayout.vue` uses the header layout by default. Change its import to `@/layouts/app/SidebarLayout.vue` to use the sidebar layout throughout the application.

## Change the default theme preset

Update the preset import in `resources/js/app.ts` and the default value in `resources/js/composables/useThemePreset.ts`. See [Theming](/features/theming).
