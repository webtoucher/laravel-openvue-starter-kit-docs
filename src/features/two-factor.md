# Two-factor authentication

Two-factor authentication is implemented with Fortify's TOTP support. Confirmation and password confirmation are both enabled in `config/fortify.php`.

## Setup flow

1. Open `/settings/two-factor`. Fortify requires the current password before showing the page.
2. The page shows a QR code, a manual setup key, and a six-digit confirmation field.
3. Scan the QR code with an authenticator app, or enter the setup key manually.
4. Enter the six-digit code. The form submits automatically when the sixth digit is entered.
5. After confirmation, the page shows recovery codes and a success toast.

The setup form deliberately has no Continue button. The code input is watched in `resources/js/pages/settings/TwoFactor.vue`, and submission starts as soon as the code reaches six digits and no request is already in flight.

## QR code quiet zone

Fortify generates the QR code with no margin. The modal background is dark, so the dark modules at the edge of the QR code can merge with the background and make scanning unreliable.

The QR wrapper in `TwoFactor.vue` therefore adds a white quiet zone:

```vue
<div
    v-if="qrCode"
    class="mx-auto w-fit [border-radius:var(--p-card-border-radius)] border dynamic-border bg-white p-[20px] [&_svg]:block"
    v-html="qrCode"
/>
```

Do not remove the white background or padding. Manual setup-key entry is a fallback, not a replacement for a scannable QR code.

## Login challenge

When a user with confirmed two-factor authentication signs in, Fortify redirects to `/two-factor-challenge`.

- In authenticator mode, the six-digit code submits automatically. There is no Continue button.
- In recovery-code mode, the Continue button remains because recovery codes do not have a fixed length that can trigger auto-submit.

The challenge behavior lives in `resources/js/pages/auth/TwoFactorChallenge.vue`.

## Recovery codes

Recovery codes are available after confirmation and can be regenerated from the two-factor settings page. Store them somewhere safe. Each code can be used once to complete a login when the authenticator is unavailable.

## Key files

| File | Responsibility |
| --- | --- |
| `config/fortify.php` | Enables two-factor authentication with confirmation and password confirmation |
| `app/Http/Controllers/Settings/TwoFactorAuthenticationController.php` | Loads the QR code, setup key, and recovery codes |
| `resources/js/pages/settings/TwoFactor.vue` | Setup, confirmation, recovery codes, and disable flow |
| `resources/js/pages/auth/TwoFactorChallenge.vue` | Login challenge |
| `app/Providers/FortifyServiceProvider.php` | Two-factor challenge view and confirmation response |
