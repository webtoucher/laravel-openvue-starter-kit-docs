# Introduction

Laravel + OpenVue is an authentication-first starter kit built with Laravel, Inertia.js, Vue, and OpenVue components. It provides a working application shell, complete authentication flows, and a typed frontend, so you can start with application code instead of infrastructure.

Components come from [OpenVue](https://openvue.dev/), a Vue 3 library that continues the PrimeVue 4 API.

## Stack

- Laravel 13 with Laravel Fortify
- Inertia.js 3, Vue 3, and OpenVue
- Tailwind CSS 4
- PostgreSQL
- PHP and Node.js
- DDEV for local development

## What is included

- Login, registration, password reset, email verification, and password confirmation.
- Profile and password settings, appearance settings, and account deletion.
- Two-factor authentication with QR setup, a manual setup key, recovery codes, and automatic code submission.
- Five OpenVue theme presets and light, dark, and system color modes. The preset switcher ships with the kit but is not mounted by default.
- Inertia-aware wrappers for OpenVue navigation components.
- Server-driven pagination, filtering, and sorting helpers.
- Typed shared Inertia props with Spatie Data and generated TypeScript declarations.
- Flash messages, toast notifications, and centralized error handling.
- Server-side rendering support.
- PHPStan, PHPUnit, Pint, ESLint, and TypeScript checks.

## What is not included

Roles and permissions, multi-tenancy, API tokens, billing, an admin panel, and interface localization are not part of the kit. The interface ships in English; [Customization](/development/customization) explains how to add translations.

## Updates

This starter kit can be installed with `composer create-project` (see [Installation](/get-started/installation)) or used as a GitHub template. Once a project is created, later changes to the starter kit are not merged into existing projects automatically. Changes are published in [GitHub releases](https://github.com/webtoucher/laravel-openvue-starter-kit/releases).

## Naming notes

OpenVue keeps several names from the PrimeVue API for compatibility. In this project:

- The Tailwind integration package is named `tailwindcss-primeui`.
- The CSS layer is named `primevue`.
- The auto-import resolver is imported as `PrimeVueResolver`.

These names are part of the OpenVue package layout; application code uses OpenVue imports and components.

## Feedback

Questions, suggestions, and bug reports are welcome in [GitHub Issues](https://github.com/webtoucher/laravel-openvue-starter-kit/issues).

## Next steps

Follow [Installation](/get-started/installation), then read [Project structure](/get-started/project-structure) and [Add a page](/guide/add-a-page).
