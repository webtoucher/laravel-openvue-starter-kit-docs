# Pagination

`usePaginatedData()` and `usePaginatedDataTable()` keep pagination, filters, and sorting in the URL and request only the data that changed through Inertia. The frontend helpers expect the backend to read the same query parameters.

## Query parameters

A paginated request sends:

```text
?filters[name][value]=ann
&filters[name][matchMode]=contains
&page=1
&rows=20
&sortField=name
&sortOrder=1
```

`page` is one-based, `rows` is the page size, and `sortOrder` is `1` for ascending and `-1` for descending. The list of filters is a nested object keyed by field name.

## Backend contract

Read the parameters in the controller, whitelist filterable and sortable fields, and return a Laravel paginator. The following example handles the match modes used by OpenVue data filters:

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

The field whitelist prevents arbitrary column names from reaching the query builder, and filter values remain bound parameters. LIKE patterns escape `%`, `_`, and `\` so that user input is matched literally. The whitelist is not an authorization check: add `$this->authorize()` or a policy before returning the list.

### Other match modes

The controller above handles text filters. For numeric columns, add `between`, `lt`, `lte`, `gt`, and `gte` with `whereBetween` and plain comparisons. Date columns require `whereDate()` with `dateIs`, `dateIsNot`, `dateBefore`, or `dateAfter`, and their own whitelist: a timestamp column must never receive `contains`, because `ilike` against a timestamp fails in PostgreSQL.

## DataTable

Use `usePaginatedDataTable()` for OpenVue `DataTable`:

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

Add `lazy` when the data arrives through a deferred Inertia prop so the table does not emit filter or sort events while it is updating.

## Custom UI

Use `usePaginatedData()` when the page is not a `DataTable`. It exposes the same `filters`, `sorting`, `pagination`, and `paginate()` state for a custom list:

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

`hardReset()` clears filters, sorting, and pagination from both state and the URL. `reset()` restores the initial values.

## Composable reference

Both helpers accept `propDataToFetch` (one prop name or an array), `initialFilters`, and `initialRows` (default `20`).

| Value | Available from | Purpose |
| --- | --- | --- |
| `processing` | both | `true` while the Inertia request is in flight. |
| `filters`, `sorting`, `pagination` | both | Reactive state bound to the table or custom controls. |
| `firstDatasetIndex` | both | Zero-based index of the first row: `(page - 1) * rows`. |
| `filteredOrSorted` | both | `true` when the current URL has an active filter or sort. |
| `debounceInputFilter(callback)` | both | Debounces a callback by 300 ms for text inputs. |
| `fetchData(options?)` | both | Requests the paginated prop with the current state; accepts `onSuccess`, `onError`, and `onFinish`. |
| `paginate(event)` | both | Page-change handler for `DataTable` and `Paginator`; returns to page 1 when `rows` changes. |
| `reset(options?)` | both | Restores initial filters, sorting, and page size, then fetches. |
| `hardReset(options?)` | both | Clears state and URL query parameters, then fetches the first page. |
| `filter(options?)` | `usePaginatedData` | Resets to page 1 and fetches with the current filters. |
| `scrollToTop()` | `usePaginatedData` | Smooth-scrolls to the top after a request. |
| `parseUrlParams()` | `usePaginatedData` | Restores state from `queryParams`; runs on mount automatically. |
| `filter(event)` | `usePaginatedDataTable` | `DataTable` filter handler; replaces `filters` with the event payload and fetches. |
| `sort(event)` | `usePaginatedDataTable` | `DataTable` sort handler; updates `sorting` and fetches. |

`usePaginatedDataTable` calls `scrollToTop()` after pagination, filtering, sorting, and reset, but does not return it; import `usePaginatedData` if the page needs to control scrolling itself.

Each request writes filters, `page`, `rows`, `sortField`, and `sortOrder` to the URL. On mount, `parseUrlParams()` reads them back from the shared `queryParams` prop, so a reload or a shared link keeps the current view. Date filters are restored as `Date` objects and numeric strings are converted to numbers.
