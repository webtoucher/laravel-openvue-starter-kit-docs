# Пагинация

`usePaginatedData()` и `usePaginatedDataTable()` хранят пагинацию, фильтры и сортировку в URL и запрашивают через Inertia только изменившиеся данные. Фронтенд-помощники ожидают, что бэкенд читает те же параметры запроса.

## Параметры запроса

Запрос с пагинацией отправляет:

```text
?filters[name][value]=ann
&filters[name][matchMode]=contains
&page=1
&rows=20
&sortField=name
&sortOrder=1
```

`page` считается с единицы, `rows` — размер страницы, `sortOrder` равен `1` для возрастания и `-1` для убывания. Список фильтров — вложенный объект с именами полей в качестве ключей.

## Контракт бэкенда

Читайте параметры в контроллере, ограничивайте допустимые поля фильтрации и сортировки и возвращайте пагинатор Laravel. Пример ниже обрабатывает режимы сравнения, которые используют фильтры данных OpenVue:

```php
<?php

namespace App\Http\Controllers;

use App\Data\UserData;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $allowedFilters = ['name', 'email'];
        $allowedSorts = ['name', 'email', 'created_at'];

        $query = User::query();

        foreach ($request->array('filters') as $field => $filter) {
            if (! in_array($field, $allowedFilters, true)) {
                continue;
            }

            $value = $filter['value'] ?? null;
            $matchMode = $filter['matchMode'] ?? 'contains';

            if ($value === null || $value === '' || $value === []) {
                continue;
            }

            if ($matchMode !== 'in' && ! is_scalar($value)) {
                continue;
            }

            if (in_array($matchMode, ['contains', 'notContains', 'startsWith', 'endsWith'], true) && ! is_string($value)) {
                continue;
            }

            $escaped = is_string($value)
                ? str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $value)
                : '';

            match ($matchMode) {
                'contains' => $query->where($field, 'ilike', "%{$escaped}%"),
                'notContains' => $query->where($field, 'not ilike', "%{$escaped}%"),
                'startsWith' => $query->where($field, 'ilike', "{$escaped}%"),
                'endsWith' => $query->where($field, 'ilike', "%{$escaped}"),
                'equals' => $query->where($field, $value),
                'notEquals' => $query->where($field, '!=', $value),
                'in' => $query->whereIn($field, (array) $value),
                default => null,
            };
        }

        $sortField = $request->string('sortField')->toString();
        $sortOrder = $request->integer('sortOrder', 1) === -1 ? 'desc' : 'asc';

        if (in_array($sortField, $allowedSorts, true)) {
            $query->orderBy($sortField, $sortOrder);
        } else {
            $query->latest();
        }

        $rows = min(max($request->integer('rows', 20), 1), 100);
        $page = max($request->integer('page', 1), 1);

        $users = $query
            ->paginate($rows, ['*'], 'page', $page)
            ->through(fn (User $user) => UserData::from($user));

        return Inertia::render('Users/Index', [
            'users' => $users,
        ]);
    }
}
```

Белый список полей не позволяет произвольным именам колонок попасть в построитель запросов, а значения фильтров остаются связанными параметрами. В шаблонах LIKE экранируются `%`, `_` и `\`, поэтому ввод пользователя сравнивается буквально. Белый список не заменяет проверку прав: добавьте `$this->authorize()` или политику перед возвратом списка.

### Другие режимы сравнения

Контроллер выше обрабатывает текстовые фильтры. Для числовых колонок добавьте `between`, `lt`, `lte`, `gt` и `gte` через `whereBetween` и обычные сравнения. Для датовых колонок нужны `whereDate()` и режимы `dateIs`, `dateIsNot`, `dateBefore` или `dateAfter`, причём в отдельном белом списке: столбец с датой и временем не должен получать `contains`, потому что `ilike` по такому столбцу в PostgreSQL завершается ошибкой.

## DataTable

Для `DataTable` из OpenVue используйте `usePaginatedDataTable()`:

```ts
import { FilterMatchMode } from '@openvue/core/api'
import { usePaginatedDataTable } from '@/composables/usePaginatedDataTable'

const {
    processing,
    filters,
    sorting,
    pagination,
    firstDatasetIndex,
    paginate,
    filter,
    sort,
} = usePaginatedDataTable('users', {
    name: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS,
    },
})
```

```vue
<DataTable
    lazy
    :value="users.data"
    :loading="processing"
    :filters="filters"
    :sortField="sorting.field"
    :sortOrder="sorting.order"
    :first="firstDatasetIndex"
    :rows="pagination.rows"
    :totalRecords="users.total"
    @page="paginate"
    @filter="filter"
    @sort="sort"
>
    <Column field="name" header="Name" sortable filter />
    <Column field="email" header="Email" sortable filter />
</DataTable>
```

Добавляйте `lazy`, когда данные приходят через отложенный проп Inertia, чтобы таблица не отправляла события фильтрации и сортировки во время обновления.

## Собственный интерфейс

Используйте `usePaginatedData()`, когда страница не является `DataTable`. Он предоставляет то же состояние `filters`, `sorting`, `pagination` и `paginate()` для собственного списка:

```ts
import { FilterMatchMode } from '@openvue/core/api'
import { usePaginatedData } from '@/composables/usePaginatedData'

const {
    processing,
    filters,
    pagination,
    firstDatasetIndex,
    debounceInputFilter,
    paginate,
    filter,
    hardReset,
} = usePaginatedData('users', {
    name: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS,
    },
})
```

```vue
<InputText
    v-model="filters.name.value"
    @input="debounceInputFilter(() => filter())"
/>

<Paginator
    :first="firstDatasetIndex"
    :rows="pagination.rows"
    :totalRecords="users.total"
    @page="paginate"
/>
```

`hardReset()` очищает фильтры, сортировку и пагинацию и в состоянии, и в URL. `reset()` возвращает начальные значения.

## Справочник по composable

Оба помощника принимают `propDataToFetch` (одно имя пропа или массив), `initialFilters` и `initialRows` (по умолчанию `20`).

| Значение | Доступно из | Назначение |
| --- | --- | --- |
| `processing` | оба | `true`, пока выполняется запрос Inertia. |
| `filters`, `sorting`, `pagination` | оба | Реактивное состояние для таблицы или собственных элементов управления. |
| `firstDatasetIndex` | оба | Индекс с нуля для первой строки страницы: `(page - 1) * rows`. |
| `filteredOrSorted` | оба | `true`, если в текущем URL есть активный фильтр или сортировка. |
| `debounceInputFilter(callback)` | оба | Откладывает вызов callback на 300 мс для текстовых полей. |
| `fetchData(options?)` | оба | Запрашивает пагинированный проп с текущим состоянием; принимает `onSuccess`, `onError` и `onFinish`. |
| `paginate(event)` | оба | Обработчик смены страницы для `DataTable` и `Paginator`; при изменении `rows` возвращает на первую страницу. |
| `reset(options?)` | оба | Возвращает начальные фильтры, сортировку и размер страницы и запрашивает данные. |
| `hardReset(options?)` | оба | Очищает состояние и параметры URL и запрашивает первую страницу. |
| `filter(options?)` | `usePaginatedData` | Сбрасывает на первую страницу и запрашивает данные с текущими фильтрами. |
| `scrollToTop()` | `usePaginatedData` | Плавно прокручивает страницу наверх после запроса. |
| `parseUrlParams()` | `usePaginatedData` | Восстанавливает состояние из `queryParams`; при монтировании вызывается автоматически. |
| `filter(event)` | `usePaginatedDataTable` | Обработчик фильтрации `DataTable`; заменяет `filters` данными события и запрашивает данные. |
| `sort(event)` | `usePaginatedDataTable` | Обработчик сортировки `DataTable`; обновляет `sorting` и запрашивает данные. |

`usePaginatedDataTable` вызывает `scrollToTop()` после смены страницы, фильтрации, сортировки и сброса, но не возвращает его; если странице нужно управлять прокруткой самой, используйте `usePaginatedData`.

Каждый запрос записывает фильтры, `page`, `rows`, `sortField` и `sortOrder` в URL. При монтировании `parseUrlParams()` читает их из общего пропа `queryParams`, поэтому перезагрузка и общая ссылка сохраняют текущий вид. Датовые фильтры восстанавливаются как `Date`, а числовые строки превращаются в числа.
