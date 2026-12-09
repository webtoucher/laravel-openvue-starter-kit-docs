# TypeScript и данные

PHP-пейлоады типизируются через `spatie/laravel-data`, а фронтенд-контракты генерируются через `spatie/laravel-typescript-transformer`.

## Data-классы

Общие структурированные пейлоады находятся в `app/Data`. Пометьте класс атрибутом `#[TypeScript]`, чтобы включить его в сгенерированные декларации:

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

`UserData` передаётся через `HandleInertiaRequests` как `auth.user`.

## Конфигурация трансформера

`App\Providers\TypeScriptTransformerServiceProvider` настраивает:

- Каталоги преобразования: `app/Data`.
- Каталог вывода: `resources/js/types`.
- Writer: `generated.d.ts`.
- Вывод хелпера маршрутов: `resources/js/utils/route.ts`.
- Замену значений Carbon на `string`.

Запускайте трансформер после изменения Data-классов или сигнатур маршрутов:

```bash
ddev artisan typescript:transform
```

`ddev composer dev` также запускает трансформер в режиме наблюдения.

Не редактируйте вручную `resources/js/types/generated.d.ts` и `resources/js/utils/route.ts`. Это сгенерированные файлы.

## Общие пропсы страниц

Используйте `SharedPageProps<T>` из `@/types` для пропсов страниц:

```ts
import type { SharedPageProps } from '@/types'

defineProps<SharedPageProps<{
    contacts: LengthAwarePaginator<App.Data.ContactData>
}>>()
```

Общая структура включает:

- `colorScheme`
- `currentRouteName`
- `auth.user`
- `queryParams`

Держите `SharedPageProps` и `HandleInertiaRequests` согласованными при изменении общих данных.

## Пагинированные данные

Используйте тип `LengthAwarePaginator<T>` для пагинаторов Laravel. Если вы преобразуете элементы пагинатора в Data-объекты, преобразуйте элементы и укажите generic-тип:

```php
$contacts = $request->user()
    ->contacts()
    ->paginate()
    ->through(fn (Contact $contact) => ContactData::from($contact));
```

Тогда тип пропса на фронтенде будет `LengthAwarePaginator<App.Data.ContactData>`.

## Хелпер маршрутов

Импортируйте именованные маршруты из `@/utils/route`:

```ts
import { route } from '@/utils/route'

route('dashboard')
route('profile.edit')
```

Хелпер генерируется из маршрутов Laravel. Перегенерируйте его при изменении сигнатур маршрутов.

## Проверка типов

```bash
ddev npm run typecheck
```

Команда запускает `vue-tsc --noEmit`. Запускайте её вместе с PHPStan перед созданием pull request.
