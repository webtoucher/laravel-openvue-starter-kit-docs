# Introduction

This documentation covers the `webtoucher/laravel-openvue-starter-kit` fork of the Laravel + PrimeVue starter kit. The fork keeps the authentication-first structure of the original project while modernizing the stack:

- PrimeVue was replaced with [OpenVue](https://openvue.dev/), a community-maintained continuation of PrimeVue 4.
- Docker Compose and Laravel Sail were replaced with [DDEV](https://ddev.com/).
- MySQL was replaced with PostgreSQL 18.
- Laravel, PHP, Node.js, and the frontend toolchain were upgraded.

The upstream documentation describes the PrimeVue version. This site documents the current fork.

## Stack

| Area | Version |
| --- | --- |
| PHP | 8.6 |
| Laravel | 13.15 |
| Laravel Fortify | 1.36 |
| Inertia.js | 3 |
| Vue | 3.5 |
| OpenVue | 1.2 |
| Tailwind CSS | 4.3 |
| PostgreSQL | 18 |
| Node.js | 24 |
| PHPStan / Larastan | 2.1 / 3.4, level 8 |
| PHPUnit | 13 |

## What is included

- All Laravel Fortify authentication flows: login, registration, password reset, email verification, password confirmation, and two-factor authentication.
- A user profile area for updating name, email, and password, plus account deletion.
- Two-factor authentication with QR setup, manual setup key, recovery codes, and automatic submission of the six-digit code.
- Light, dark, and system color modes stored in a cookie.
- Five OpenVue theme presets and a preset selector in the appearance settings.
- Inertia-aware wrappers for OpenVue menu, menubar, breadcrumb, tab, tiered menu, context menu, and panel menu components.
- `usePaginatedData()` and `usePaginatedDataTable()` composables for server-driven pagination, filtering, and sorting.
- End-to-end type safety with `spatie/laravel-data` and `spatie/laravel-typescript-transformer`.
- Flash messages rendered as inline OpenVue `Message` components or as `Toast` notifications.
- Centralized error handling that shows 4xx and 5xx failures as toasts for Inertia mutations.
- Server-side rendering configured out of the box.
- DDEV configuration for PHP 8.6, PostgreSQL 18, Node.js 24, Vite, and Mailpit.
- PHPStan level 8, PHPUnit, Pint, ESLint, and TypeScript checks.

## Compatibility notes

Some internal names still use the PrimeVue spelling because OpenVue preserves the PrimeVue API and package layout:

- The Tailwind integration package is still named `tailwindcss-primeui`.
- The CSS layer name in `resources/js/app.ts` is still `primevue`.
- The auto-import resolver is imported as `PrimeVueResolver` from `@openvue/auto-import-resolver`.

These names are intentional. New application code should use OpenVue imports and components.

## Documentation languages

The site is available in English, Russian, and Chinese. Use the language selector in the navigation bar to switch. When changing documentation, update all three language versions in the same change.
