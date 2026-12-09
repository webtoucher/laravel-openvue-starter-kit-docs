# usePaginatedData

`usePaginatedData()` manages server-driven pagination, filtering, and sorting with Inertia and OpenVue's `Paginator` component. It keeps state in the URL, performs Inertia visits, and exposes loading state.

## Requirements

The composable reads the `queryParams` shared prop, which is provided by `HandleInertiaRequests`. Keep that prop available when using the composable.

## Parameters

```ts
usePaginatedData(
    propDataToFetch: string | string[],
    initialFilters: OpenVueDataFilters = {},
    initialRows = 20,
)
```

- `propDataToFetch` — Inertia prop key or keys to request from the controller.
- `initialFilters` — Initial filter values and match modes per field.
- `initialRows` — Initial page size.

## Returned state

| Name | Description |
| --- | --- |
| `processing` | `true` while a request is in flight |
| `filters` | Reactive filter metadata |
| `sorting` | Reactive sort field and order |
| `pagination` | Reactive page and rows |
| `firstDatasetIndex` | Zero-based index of the first row on the page |
| `filteredOrSorted` | `true` when URL filters or sorting are active |
| `debounceInputFilter` | Debounced wrapper for text filter inputs |
| `scrollToTop` | Smoothly scrolls to the top |
| `fetchData` | Performs an Inertia GET visit |
| `paginate` | Updates pagination state and fetches |
| `filter` | Resets to page 1 and fetches |
| `reset` | Restores initial filters, sorting, and pagination |
| `hardReset` | Visits the current path with no query parameters |
| `parseUrlParams` | Hydrates state from the current URL |

`parseUrlParams()` runs on mount, so a page can be restored from a shared or bookmarked URL.

## Example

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
} = usePaginatedData('contacts', {
    name: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS,
    },
})
```

Use the returned values with an OpenVue `Paginator`:

```vue
<Paginator
    :first="firstDatasetIndex"
    :rows="pagination.rows"
    :totalRecords="contacts.total"
    @page="paginate"
/>
```

For text filters, wrap the filter call so requests are debounced:

```vue
<InputText
    v-model="filters.name.value"
    @input="debounceInputFilter(() => filter())"
/>
```

## Notes

- `paginate()` converts the zero-based OpenVue page event to a one-based Laravel page.
- `hardReset()` is the correct way to clear all active filters and sorting from both state and the URL.
- The composable requests only `propDataToFetch` and `queryParams`, which keeps pagination visits small.
- For a genuinely tabular UI, use [`usePaginatedDataTable()`](/features/composables/usePaginatedDataTable) instead.
