# usePaginatedDataTable

`usePaginatedDataTable()` extends [`usePaginatedData()`](/features/composables/usePaginatedData) for OpenVue's paginated `DataTable`. Filtering and sorting are event-driven and map directly to DataTable events.

## Parameters

```ts
usePaginatedDataTable(
    propDataToFetch: string | string[],
    initialFilters: OpenVueDataFilters = {},
    initialRows = 20,
)
```

The parameters and inherited state are the same as `usePaginatedData()`:

- `processing`
- `filters`
- `sorting`
- `pagination`
- `firstDatasetIndex`
- `filteredOrSorted`
- `debounceInputFilter`
- `scrollToTop`
- `fetchData`
- `paginate`
- `hardReset`

## Additional functions

| Name | Description |
| --- | --- |
| `filter(event)` | Applies filters from a DataTable filter event and fetches |
| `sort(event)` | Applies sorting from a DataTable sort event and fetches |
| `reset()` | Restores initial filters, sorting, and pagination for the table |

`reset()` updates `sorting.field` and `sorting.order` in place. This matters because `DataTable` keeps a reference to the sorting state.

## Example

```ts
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
} = usePaginatedDataTable('contacts')
```

```vue
<DataTable
    lazy
    :value="contacts.data"
    :loading="processing"
    :filters="filters"
    :sortField="sorting.field"
    :sortOrder="sorting.order"
    :first="firstDatasetIndex"
    :rows="pagination.rows"
    :totalRecords="contacts.total"
    @page="paginate"
    @filter="filter"
    @sort="sort"
>
    <Column field="name" header="Name" sortable filter />
    <Column field="email" header="Email" sortable filter />
</DataTable>
```

## Deferred props

Add the `lazy` prop when the table data arrives through deferred Inertia props. Without it, the table can re-trigger its own filter or sort events while updating, which leads to recursive requests.

## Filtering

Place filter controls in each `Column` filter slot and let DataTable produce the filter event. The composable copies the event's `matchMode` metadata into `filters` and performs the request. Empty arrays are normalized to `null` to avoid backend filtering issues.

## Sorting and pagination

`sort()` resets to page 1 and stores the event's field and order. `paginate()` resets to page 1 when the page size changes and otherwise advances to the requested zero-based page.
