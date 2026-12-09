# usePaginatedData

`usePaginatedData()` управляет серверной пагинацией, фильтрацией и сортировкой с Inertia и компонентом `Paginator` OpenVue. Композабл хранит состояние в URL, выполняет визиты Inertia и предоставляет состояние загрузки.

## Требования

Композабл читает общий проп `queryParams`, который предоставляет `HandleInertiaRequests`. При использовании композабла этот проп должен оставаться доступным.

## Параметры

```ts
usePaginatedData(
    propDataToFetch: string | string[],
    initialFilters: OpenVueDataFilters = {},
    initialRows = 20,
)
```

- `propDataToFetch` — ключ или ключи пропсов Inertia, запрашиваемые у контроллера.
- `initialFilters` — начальные значения фильтров и режимы совпадения для каждого поля.
- `initialRows` — начальный размер страницы.

## Возвращаемое состояние

| Имя | Описание |
| --- | --- |
| `processing` | `true`, пока выполняется запрос |
| `filters` | Реактивные метаданные фильтров |
| `sorting` | Реактивное поле и порядок сортировки |
| `pagination` | Реактивные страница и количество строк |
| `firstDatasetIndex` | Индекс первой строки страницы, начиная с нуля |
| `filteredOrSorted` | `true`, если в URL активны фильтры или сортировка |
| `debounceInputFilter` | Обёртка с debounce для текстовых фильтров |
| `scrollToTop` | Плавная прокрутка вверх |
| `fetchData` | Выполняет GET-визит Inertia |
| `paginate` | Обновляет пагинацию и загружает данные |
| `filter` | Сбрасывает на страницу 1 и загружает данные |
| `reset` | Восстанавливает начальные фильтры, сортировку и пагинацию |
| `hardReset` | Открывает текущий путь без query-параметров |
| `parseUrlParams` | Восстанавливает состояние из текущего URL |

`parseUrlParams()` вызывается при монтировании, поэтому страницу можно восстановить из сохранённой или расшаренной ссылки.

## Пример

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

Используйте возвращённые значения с `Paginator` OpenVue:

```vue
<Paginator
    :first="firstDatasetIndex"
    :rows="pagination.rows"
    :totalRecords="contacts.total"
    @page="paginate"
/>
```

Для текстовых фильтров оборачивайте вызов фильтра, чтобы запросы срабатывали с задержкой:

```vue
<InputText
    v-model="filters.name.value"
    @input="debounceInputFilter(() => filter())"
/>
```

## Примечания

- `paginate()` преобразует событие страницы OpenVue с нулевой базой в страницу Laravel с единичной базой.
- `hardReset()` — правильный способ очистить все активные фильтры и сортировку и в состоянии, и в URL.
- Композабл запрашивает только `propDataToFetch` и `queryParams`, поэтому визиты пагинации остаются небольшими.
- Для действительно табличного интерфейса используйте [`usePaginatedDataTable()`](/ru/features/composables/usePaginatedDataTable).
