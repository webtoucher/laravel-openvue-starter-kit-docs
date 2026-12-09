# usePaginatedData

`usePaginatedData()` 使用 Inertia 和 OpenVue 的 `Paginator` 组件管理服务端分页、筛选和排序。它将状态保存在 URL 中，执行 Inertia 访问，并暴露加载状态。

## 要求

该组合式函数读取 `queryParams` 共享属性，该属性由 `HandleInertiaRequests` 提供。使用组合式函数时请保留该属性。

## 参数

```ts
usePaginatedData(
    propDataToFetch: string | string[],
    initialFilters: OpenVueDataFilters = {},
    initialRows = 20,
)
```

- `propDataToFetch` — 从控制器请求的 Inertia 属性键，可为一个或多个。
- `initialFilters` — 每个字段的初始筛选值和匹配模式。
- `initialRows` — 初始每页行数。

## 返回状态

| 名称 | 说明 |
| --- | --- |
| `processing` | 请求进行中时为 `true` |
| `filters` | 响应式筛选元数据 |
| `sorting` | 响应式排序字段和顺序 |
| `pagination` | 响应式页码和行数 |
| `firstDatasetIndex` | 当前页第一行的零基索引 |
| `filteredOrSorted` | URL 中存在筛选或排序时为 `true` |
| `debounceInputFilter` | 文本筛选输入的防抖包装函数 |
| `scrollToTop` | 平滑滚动到顶部 |
| `fetchData` | 执行 Inertia GET 访问 |
| `paginate` | 更新分页状态并请求数据 |
| `filter` | 重置到第 1 页并请求数据 |
| `reset` | 恢复初始筛选、排序和分页 |
| `hardReset` | 访问当前路径并清除查询参数 |
| `parseUrlParams` | 从当前 URL 恢复状态 |

`parseUrlParams()` 在挂载时运行，因此可以从共享或收藏的 URL 恢复页面。

## 示例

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

将返回值与 OpenVue `Paginator` 一起使用：

```vue
<Paginator
    :first="firstDatasetIndex"
    :rows="pagination.rows"
    :totalRecords="contacts.total"
    @page="paginate"
/>
```

对于文本筛选，请包装筛选调用，使请求经过防抖：

```vue
<InputText
    v-model="filters.name.value"
    @input="debounceInputFilter(() => filter())"
/>
```

## 说明

- `paginate()` 将 OpenVue 的零基页码事件转换为 Laravel 的一基页码。
- `hardReset()` 是从状态和 URL 中清除所有活动筛选和排序的正确方式。
- 组合式函数只请求 `propDataToFetch` 和 `queryParams`，因此分页访问保持轻量。
- 对于真正的表格界面，请使用 [`usePaginatedDataTable()`](/zh/features/composables/usePaginatedDataTable)。
