# Authentication

Authentication is powered by [Laravel Fortify](https://laravel.com/docs/master/fortify). Fortify registers the backend routes and controllers, while the starter kit provides Inertia pages for every flow.

## Enabled features

The feature list lives in `config/fortify.php`:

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

The default authenticated home path is `/dashboard`, and usernames are lowercased before storage.

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET, POST | `/login` | Sign in |
| GET, POST | `/register` | Register |
| POST | `/logout` | Sign out |
| GET, POST | `/forgot-password` | Request a password reset link |
| GET | `/reset-password/{token}` | Show the reset form |
| POST | `/reset-password` | Store a new password |
| GET | `/verify-email` | Email verification notice |
| GET | `/verify-email/{id}/{hash}` | Verify an email address |
| POST | `/email/verification-notification` | Resend the verification email |
| GET, POST | `/confirm-password` | Confirm the current password |
| GET, POST | `/two-factor-challenge` | Complete a two-factor login |
| GET | `/settings/profile` | Profile settings |
| PATCH | `/settings/profile` | Update the profile |
| DELETE | `/settings/profile` | Delete the account |
| GET | `/settings/password` | Password settings |
| PUT | `/settings/password` | Update the password |
| GET | `/settings/two-factor` | Two-factor settings |
| GET | `/settings/appearance` | Appearance settings |

The dashboard route uses the `auth` and `verified` middleware. A newly registered user must verify their email before accessing it.

## Fortify screens

Fortify view callbacks are registered in `app/Providers/FortifyServiceProvider.php`. They render these Inertia pages:

- `resources/js/pages/auth/Login.vue`
- `resources/js/pages/auth/Register.vue`
- `resources/js/pages/auth/ForgotPassword.vue`
- `resources/js/pages/auth/ResetPassword.vue`
- `resources/js/pages/auth/VerifyEmail.vue`
- `resources/js/pages/auth/ConfirmPassword.vue`
- `resources/js/pages/auth/TwoFactorChallenge.vue`

Change the Inertia component or its props in the provider when you need to customize a screen.

## Shared user data

`HandleInertiaRequests` shares the authenticated user as `App\Data\UserData` or `null`:

```php
'auth' => [
    'user' => Auth::check() ? UserData::from($request->user()) : null,
],
```

On the frontend, use the `SharedPageProps<T>` type from `@/types` to keep page props aligned with the shared shape.

## Profile and password

Authenticated users can:

- Update their name and email.
- Update their password.
- Delete their account after confirming the action in a modal.

Profile updates use `ProfileUpdateRequest`; password updates use `PasswordController`. The settings routes are defined in `routes/settings.php`.

## Rate limiting

Login attempts are limited to five per minute per email and IP address. Two-factor attempts are limited to five per minute per login session. Both limiters are configured in `FortifyServiceProvider`.

## Two-factor authentication

Two-factor setup, confirmation, recovery codes, and the login challenge are documented in [Two-factor authentication](/features/two-factor).
