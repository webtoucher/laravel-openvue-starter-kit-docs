# usePaginatedDataTable

`usePaginatedDataTable()` расширяет [`usePaginatedData()`](/ru/features/composables/usePaginatedData) для пагинированного `DataTable` OpenVue. Фильтрация и сортировка управляются событиями и напрямую соответствуют событиям DataTable.

## Параметры

```ts
usePaginatedDataTable(
    propDataToFetch: string | string[],
    initialFilters: OpenVueDataFilters = {},
    initialRows = 20,
)
```

Параметры и унаследованное состояние совпадают с `usePaginatedData()`:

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

## Дополнительные функции

| Имя | Описание |
| --- | --- |
| `filter(event)` | Применяет фильтры из события DataTable и загружает данные |
| `sort(event)` | Применяет сортировку из события DataTable и загружает данные |
| `reset()` | Восстанавливает начальные фильтры, сортировку и пагинацию для таблицы |

`reset()` обновляет `sorting.field` и `sorting.order` на месте. Это важно, потому что `DataTable` хранит ссылку на состояние сортировки.

## Пример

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

## Отложенные пропсы

Добавьте проп `lazy`, если данные таблицы приходят через отложенные пропсы Inertia. Без него таблица может повторно вызывать свои события фильтрации или сортировки во время обновления, что приводит к рекурсивным запросам.

## Фильтрация

Размещайте элементы управления фильтрами в слоте фильтра каждой `Column` и позволяйте DataTable формировать событие фильтра. Композабл копирует метаданные `matchMode` из события в `filters` и выполняет запрос. Пустые массивы нормализуются в `null`, чтобы избежать проблем с фильтрацией на бэкенде.

## Сортировка и пагинация

`sort()` сбрасывает на страницу 1 и сохраняет поле и порядок из события. `paginate()` сбрасывает на страницу 1 при изменении размера страницы, иначе переходит на запрошенную страницу с нулевой базой.
