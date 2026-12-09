# TypeScript и данные

PHP-пейлоады типизируются через `spatie/laravel-data`, а фронтенд-декларации генерируются через `spatie/laravel-typescript-transformer`.

## Data-классы

Структурированные пейлоады храните в `app/Data` и помечайте атрибутом `#[TypeScript]`:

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

## Сгенерированные файлы

`App\Providers\TypeScriptTransformerServiceProvider` настраивает трансформер:

- Исходный каталог: `app/Data`
- Вывод: `resources/js/types/generated.d.ts`
- Помощник маршрутов: `resources/js/utils/route.ts`
- Значения Carbon: `string`

Запускайте трансформер после изменения Data-классов или сигнатур маршрутов:

```bash
ddev artisan typescript:transform
```

`ddev composer dev` также запускает его в режиме наблюдения. Оба файла создаются трансформером и хранятся в репозитории. При деплое трансформер не запускается, поэтому после изменения Data-классов или сигнатур маршрутов перегенерируйте файлы и закоммитьте их.

## Общие пропсы страниц

Для пропсов страниц используйте `SharedPageProps<T>`:

```ts
import type { SharedPageProps } from '@/types'

defineProps<SharedPageProps<{
    users: LengthAwarePaginator<App.Data.UserData>
}>>()
```

Общая нагрузка включает цветовой режим, имя текущего маршрута, аутентифицированного пользователя и текущие параметры запроса.

## Пагинаторы

Пагинаторы Laravel типизируются как `LengthAwarePaginator<T>`. Преобразуйте элементы пагинатора в Data-объекты в контроллере:

```php
$users = User::query()
    ->paginate()
    ->through(fn (User $user) => UserData::from($user));
```

Затем укажите тип пропса `LengthAwarePaginator<App.Data.UserData>`. Фильтрация и сортировка описаны в разделе [Пагинация](/ru/features/pagination).

## Помощник маршрутов

Импортируйте именованные маршруты из `@/utils/route`:

```ts
import { route } from '@/utils/route'

route('dashboard')
route('profile.edit')
```

Помощник генерируется из маршрутов Laravel.

## Проверки

```bash
ddev npm run typecheck
ddev npm run lint
```
