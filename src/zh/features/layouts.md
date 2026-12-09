# 布局与导航

应用为已认证页面提供两种主要布局：顶部导航布局和侧边栏布局。

## 布局文件

| 文件 | 用途 |
| --- | --- |
| `resources/js/layouts/AppLayout.vue` | 页面使用的默认包装组件 |
| `resources/js/layouts/app/HeaderLayout.vue` | 顶部导航布局，默认使用 |
| `resources/js/layouts/app/SidebarLayout.vue` | 侧边栏导航布局 |
| `resources/js/layouts/GuestAuthLayout.vue` | 身份验证页面 |
| `resources/js/layouts/UserSettingsLayout.vue` | 用户设置页面 |

## 切换默认布局

`AppLayout.vue` 导入顶部导航布局：

```vue
import AppLayout from '@/layouts/app/HeaderLayout.vue'
```

要在整个应用中使用侧边栏布局，请修改导入：

```vue
import AppLayout from '@/layouts/app/SidebarLayout.vue'
```

也可以在单个页面中绕过包装组件，直接导入所需布局。

## 菜单项

导航项在 `resources/js/composables/useAppLayout.ts` 中构建。入门套件为 OpenVue 的 `MenuItem` 类型扩展了三个字段：

```ts
export interface MenuItem extends OpenVueMenuItem {
    route?: string
    lucideIcon?: LucideIcon
    lucideIconClass?: string
    active?: boolean
}
```

内部 Inertia 导航使用 `route`，外部链接使用 `url`。内部 URL 应通过 `@/utils/route` 中生成的 `route()` 辅助函数构建；存在命名路由时不要硬编码。

```ts
import { route } from '@/utils/route'

{
    label: 'Dashboard',
    lucideIcon: LayoutGrid,
    route: route('dashboard'),
}
```

## Inertia 菜单包装组件

`resources/js/components/router-link-menus` 中的组件包装 OpenVue 导航组件并保留 Inertia SPA 导航：

- `Menu.vue`
- `Menubar.vue`
- `Breadcrumb.vue`
- `ContextMenu.vue`
- `PanelMenu.vue`
- `TabMenu.vue`
- `TieredMenu.vue`

当菜单项包含 `route` 时，包装组件会渲染 Inertia `Link`，而不是普通锚点。请使用这些包装组件，不要直接导入对应的 OpenVue 组件。

## 图标

图标来自 `@lucide/vue`。项目未安装 PrimeIcons。菜单模型使用 `lucideIcon` 字段，其他 UI 中直接渲染 Lucide 组件。不要使用 `pi pi-*` 类名。

## 面包屑

`AppLayout.vue` 接受 `MenuItem[]` 类型的 `breadcrumbs` 属性，并将其传递给当前布局。当数组不为空时，顶部导航和侧边栏布局会渲染面包屑。

## 顶部导航布局细节

顶部导航布局包含：

- 桌面 menubar 和移动端抽屉菜单。
- 包含设置和退出操作的用户下拉菜单。
- 页面内容上方的 flash 消息。
- OpenVue `ScrollTop` 按钮。
- 在适用位置使用 `useSsrStorage` 保存侧边栏状态。

侧边栏布局使用相同的 SSR 安全存储辅助函数，在请求之间保留打开状态。
