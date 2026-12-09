# Layouts & navigation

The application has two authenticated layouts: a header layout and a sidebar layout. Guest and settings pages have their own layouts.

## Switch the default layout

`resources/js/layouts/AppLayout.vue` wraps pages with the header layout:

```vue
import AppLayout from '@/layouts/app/HeaderLayout.vue'
```

![Header layout](/screenshots/dashboard.png)

To use the sidebar layout throughout the application, change the import:

```vue
import AppLayout from '@/layouts/app/SidebarLayout.vue'
```

![Sidebar layout](/screenshots/sidebar-layout.png)

A single page can bypass the wrapper and import the required layout directly.

## Menu items

Navigation items are defined in `resources/js/composables/useAppLayout.ts`. The starter kit extends OpenVue's `MenuItem` type:

```ts
export interface MenuItem extends OpenVueMenuItem {
    route?: string
    lucideIcon?: LucideIcon
    lucideIconClass?: string
    active?: boolean
}
```

Use `route` for Inertia navigation and `url` for external links. Build internal URLs with the generated `route()` helper:

```ts
import { route } from '@/utils/route'

{
    key: 'dashboard',
    label: 'Dashboard',
    lucideIcon: LayoutGrid,
    route: route('dashboard'),
    active: currentRoute.value === 'dashboard',
}
```

## Inertia-aware navigation

`resources/js/components/router-link-menus` wraps OpenVue menu, menubar, breadcrumb, tab, tiered menu, context menu, and panel menu components. When an item has a `route`, the wrapper renders an Inertia `Link` instead of a plain anchor. Use these wrappers instead of the corresponding OpenVue components when a menu needs SPA navigation.

## Icons

Icons come from `@lucide/vue`. Use the `lucideIcon` field in menu models and import Lucide components directly in other UI. OpenVue icon classes such as `pi pi-*` are not used.

## Breadcrumbs

`AppLayout.vue` accepts a `breadcrumbs` prop typed as `MenuItem[]` and forwards it to the active layout. The header and sidebar layouts render breadcrumbs when the array is not empty.

```vue
const breadcrumbs = [{ label: 'Reports' }]
```

## Sidebar state

The sidebar layout persists its open state with the SSR-safe `useSsrStorage` helper:

```ts
import { useSsrStorage } from '@/composables/useSsrStorage'

const sidebarOpen = useSsrStorage('desktop-sidebar-open', true)
```

The value is read from storage after mount, so the server render and the first client render stay consistent.
