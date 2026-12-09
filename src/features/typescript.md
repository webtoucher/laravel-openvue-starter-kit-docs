# TypeScript and data

PHP payloads are typed with `spatie/laravel-data`, and frontend contracts are generated with `spatie/laravel-typescript-transformer`.

## Data classes

Shared structured payloads live in `app/Data`. Mark a class with `#[TypeScript]` to include it in the generated declarations:

```php
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class UserData extends Data
{
    public function __construct(
        public int $id,
        public string $name,
        public string $email,
        public ?string $emailVerifiedAt,
    ) {
    }
}
```

`UserData` is shared by `HandleInertiaRequests` as `auth.user`.

## Transformer configuration

`App\Providers\TypeScriptTransformerServiceProvider` configures:

- Transform directories: `app/Data`.
- Output directory: `resources/js/types`.
- Writer: `generated.d.ts`.
- Route helper output: `resources/js/utils/route.ts`.
- Carbon values replaced with `string`.

Run the transformer after changing Data classes or route signatures:

```bash
ddev artisan typescript:transform
```

`ddev composer dev` also runs the transformer in watch mode.

Do not hand-edit `resources/js/types/generated.d.ts` or `resources/js/utils/route.ts`. They are generated files.

## Shared page props

Use `SharedPageProps<T>` from `@/types` for page props:

```ts
import type { SharedPageProps } from '@/types'

defineProps<SharedPageProps<{
    contacts: LengthAwarePaginator<App.Data.ContactData>
}>>()
```

The shared shape includes:

- `colorScheme`
- `currentRouteName`
- `auth.user`
- `queryParams`

Keep `SharedPageProps` and `HandleInertiaRequests` aligned when the shared payload changes.

## Paginated data

Use the `LengthAwarePaginator<T>` type for Laravel paginators. If you transform paginator items into Data objects, transform the items and document the generic type:

```php
$contacts = $request->user()
    ->contacts()
    ->paginate()
    ->through(fn (Contact $contact) => ContactData::from($contact));
```

Then type the frontend prop as `LengthAwarePaginator<App.Data.ContactData>`.

## Route helper

Import named routes from `@/utils/route`:

```ts
import { route } from '@/utils/route'

route('dashboard')
route('profile.edit')
```

The helper is generated from Laravel routes. Regenerate it when route signatures change.

## Type checking

```bash
ddev npm run typecheck
```

This runs `vue-tsc --noEmit`. Run it together with PHPStan before opening a pull request.
