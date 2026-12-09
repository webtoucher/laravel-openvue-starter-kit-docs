# Testing

The project uses PHPUnit for backend tests, Inertia's testing helpers for page assertions, and TypeScript and ESLint checks for the frontend.

## Commands

```bash
ddev composer test
ddev composer analyse
ddev npm run typecheck
ddev npm run lint
```

## Test database

`phpunit.xml` uses a separate `testing` database. DDEV creates it automatically from the `post-start` hook, so tests do not touch development data.

Use `RefreshDatabase` in tests that write to the database. The complete example is in [Add a page](/guide/add-a-page).

## What is covered

The existing feature tests cover registration, login, email verification, password reset, password confirmation, profile and password updates, two-factor authentication, and error responses.

## Page tests

Use Inertia assertions to verify the component and its props:

```php
use Inertia\Testing\AssertableInertia as Assert;

$this->actingAs($user)
    ->get('/reports')
    ->assertOk()
    ->assertInertia(fn (Assert $page) => $page
        ->component('Reports/Index')
        ->has('reports', 2));
```

See [Add a page](/guide/add-a-page) for a complete test example.

## Frontend checks

`ddev npm run typecheck` runs `vue-tsc --noEmit`. `ddev npm run lint` runs ESLint and applies fixes. Run both after changing shared types or Vue components.
