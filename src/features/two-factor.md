# Two-factor authentication

Two-factor authentication uses Fortify's TOTP support. Confirmation and password confirmation are enabled in `config/fortify.php`.

## Setup

1. Open `/settings/two-factor`. Fortify asks for the current password first.
2. Scan the QR code with an authenticator app or enter the manual setup key.
3. Enter the six-digit code. The form submits automatically when the sixth digit is entered.
4. Confirm the setup and save the recovery codes.

The QR code is displayed on a white background with padding so authenticator apps can detect its edges reliably. Manual key entry remains available if scanning is not possible.

## Login challenge

After a user with confirmed two-factor authentication signs in, Fortify redirects to `/two-factor-challenge`.

- In authenticator mode, the six-digit code submits automatically.
- In recovery-code mode, submit the form with the Continue button because recovery codes do not have a fixed length.

The challenge page is `resources/js/pages/auth/TwoFactorChallenge.vue`. The setup page is `resources/js/pages/settings/TwoFactor.vue`.

## Recovery codes

Recovery codes are shown after confirmation and can be regenerated from the two-factor settings page. Each code can be used once when the authenticator is unavailable.

## Disabling two-factor authentication

Users can disable two-factor authentication from the settings page after confirming their password. To remove the feature from the application, see [Customization](/development/customization).
