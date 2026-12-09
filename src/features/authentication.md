# Authentication

Authentication uses [Laravel Fortify](https://laravel.com/docs/13.x/fortify) for backend routes and actions. The starter kit provides the Inertia pages and application layouts.

## Enabled features

Fortify features are configured in `config/fortify.php`:

```php
'features' => [
    Features::registration(),
    Features::resetPasswords(),
    Features::emailVerification(),
    Features::twoFactorAuthentication([
        'confirm' => true,
        'confirmPassword' => true,
    ]),
],
```

Routes are registered by Fortify. To inspect them, run:

```bash
ddev artisan route:list --path=login
ddev artisan route:list --path=settings
```

## Login and registration

Users sign in with their email address. Registration creates a user through `App\Actions\Fortify\CreateNewUser` and redirects to `/dashboard`, which requires a verified email.

Fortify view callbacks in `app/Providers/FortifyServiceProvider.php` render the pages under `resources/js/pages/auth`. Change the Inertia component or its props there when customizing a screen.

## Email verification and password reset

Email verification and password reset use Laravel's built-in notifications. In local development, Mailpit captures the messages.

Password confirmation is enabled for sensitive account settings, including two-factor setup.

## Profile and password

Authenticated users can update their name and email, change their password, and delete their account. These routes are defined in `routes/settings.php`; the pages live in `resources/js/pages/settings`.

`ProfileUpdateRequest` validates profile changes. Changing the email address clears the email verification timestamp.

## Shared user data

`HandleInertiaRequests` shares the authenticated user as `App\Data\UserData` or `null`:

```php
'auth' => [
    'user' => Auth::check() ? UserData::from($request->user()) : null,
],
```

Use the `SharedPageProps<T>` type in Vue pages to keep props aligned with the shared payload.

## Rate limiting

Login attempts are limited to five per minute per email address and IP address. Two-factor attempts are limited to five per minute per login session. Both limiters are configured in `FortifyServiceProvider`.

## Two-factor authentication

Two-factor setup, confirmation, recovery codes, and the login challenge are described in [Two-factor authentication](/features/two-factor).
