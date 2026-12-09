# usePaginatedDataTable

`usePaginatedDataTable()` 扩展了 [`usePaginatedData()`](/zh/features/composables/usePaginatedData)，用于 OpenVue 的分页 `DataTable`。筛选和排序由事件驱动，并直接映射到 DataTable 事件。

## 参数

```ts
usePaginatedDataTable(
    propDataToFetch: string | string[],
    initialFilters: OpenVueDataFilters = {},
    initialRows = 20,
)
```

参数和继承状态与 `usePaginatedData()` 相同：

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

## 额外函数

| 名称 | 说明 |
| --- | --- |
| `filter(event)` | 应用 DataTable 筛选事件并请求数据 |
| `sort(event)` | 应用 DataTable 排序事件并请求数据 |
| `reset()` | 恢复表格的初始筛选、排序和分页 |

`reset()` 会就地更新 `sorting.field` 和 `sorting.order`。这很重要，因为 `DataTable` 持有排序状态的引用。

## 示例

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

## 延迟属性

如果表格数据通过延迟 Inertia 属性到达，请添加 `lazy` 属性。否则表格在更新时可能再次触发自身的筛选或排序事件，导致递归请求。

## 筛选

将筛选控件放在每个 `Column` 的筛选插槽中，让 DataTable 生成筛选事件。组合式函数会将事件中的 `matchMode` 元数据复制到 `filters` 并执行请求。空数组会规范化为 `null`，以避免后端筛选问题。

## 排序与分页

`sort()` 会重置到第 1 页，并保存事件的字段和顺序。`paginate()` 在页面大小变化时重置到第 1 页，否则前进到请求的零基页码。
