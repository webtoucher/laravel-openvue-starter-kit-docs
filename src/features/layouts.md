# Layouts and navigation

The application has two primary authenticated layouts: a header layout and a sidebar layout.

## Layout files

| File | Purpose |
| --- | --- |
| `resources/js/layouts/AppLayout.vue` | Default wrapper used by pages |
| `resources/js/layouts/app/HeaderLayout.vue` | Header navigation layout, used by default |
| `resources/js/layouts/app/SidebarLayout.vue` | Sidebar navigation layout |
| `resources/js/layouts/GuestAuthLayout.vue` | Authentication pages |
| `resources/js/layouts/UserSettingsLayout.vue` | User settings pages |

## Switching the default layout

`AppLayout.vue` imports the header layout:

```vue
import AppLayout from '@/layouts/app/HeaderLayout.vue'
```

To use the sidebar layout throughout the application, change the import:

```vue
import AppLayout from '@/layouts/app/SidebarLayout.vue'
```

You can also bypass the wrapper on a single page and import the desired layout directly.

## Menu items

Navigation items are built in `resources/js/composables/useAppLayout.ts`. The starter kit extends OpenVue's `MenuItem` type with three fields:

```ts
export interface MenuItem extends OpenVueMenuItem {
    route?: string
    lucideIcon?: LucideIcon
    lucideIconClass?: string
    active?: boolean
}
```

Use `route` for internal Inertia navigation and `url` for external links. Build internal URLs with the generated `route()` helper from `@/utils/route`; do not hard-code them when a named route exists.

```ts
import { route } from '@/utils/route'

{
    label: 'Dashboard',
    lucideIcon: LayoutGrid,
    route: route('dashboard'),
}
```

## Inertia-aware menu wrappers

The components in `resources/js/components/router-link-menus` wrap OpenVue navigation components and preserve Inertia SPA navigation:

- `Menu.vue`
- `Menubar.vue`
- `Breadcrumb.vue`
- `ContextMenu.vue`
- `PanelMenu.vue`
- `TabMenu.vue`
- `TieredMenu.vue`

When an item has a `route`, the wrapper renders an Inertia `Link` instead of a plain anchor. Use these wrappers instead of importing the corresponding OpenVue components directly.

## Icons

Icons come from `@lucide/vue`. PrimeIcons is not installed. Use the `lucideIcon` field for menu models and render Lucide components directly in other UI. Do not use `pi pi-*` class strings.

## Breadcrumbs

`AppLayout.vue` accepts a `breadcrumbs` prop typed as `MenuItem[]` and forwards it to the active layout. Header and sidebar layouts render the breadcrumb when the array is not empty.

## Header layout specifics

The header layout includes:

- A desktop menubar and a mobile drawer.
- A user dropdown menu with settings and logout actions.
- Flash messages above the page content.
- An OpenVue `ScrollTop` button.
- `useSsrStorage` for sidebar state where applicable.

The sidebar layout persists its open state across requests with the same SSR-safe storage helper.
