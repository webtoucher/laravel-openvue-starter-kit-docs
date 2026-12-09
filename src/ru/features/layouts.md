# Макеты и навигация

В приложении два макета для аутентифицированных пользователей: с верхней навигацией и с боковой. У гостевых страниц и страниц настроек свои макеты.

## Смена макета по умолчанию

`resources/js/layouts/AppLayout.vue` оборачивает страницы макетом с верхней навигацией:

```vue
import AppLayout from '@/layouts/app/HeaderLayout.vue'
```

![Макет с верхней навигацией](/screenshots/dashboard.png)

Чтобы использовать боковую навигацию во всём приложении, измените импорт:

```vue
import AppLayout from '@/layouts/app/SidebarLayout.vue'
```

![Макет с боковой навигацией](/screenshots/sidebar-layout.png)

Отдельная страница может обойти обёртку и импортировать нужный макет напрямую.

## Пункты меню

Пункты навигации определяются в `resources/js/composables/useAppLayout.ts`. Стартовый набор расширяет тип `MenuItem` из OpenVue:

```ts
export interface MenuItem extends OpenVueMenuItem {
    route?: string
    lucideIcon?: LucideIcon
    lucideIconClass?: string
    active?: boolean
}
```

Поле `route` используйте для навигации Inertia, `url` — для внешних ссылок. Внутренние URL стройте через сгенерированный помощник `route()`:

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

## Навигация с поддержкой Inertia

`resources/js/components/router-link-menus` оборачивает компоненты меню, menubar, хлебных крошек, вкладок, tiered menu, контекстного меню и panel menu из OpenVue. Если у пункта есть `route`, обёртка рендерит `Link` из Inertia вместо обычного якоря. Используйте эти обёртки вместо соответствующих компонентов OpenVue, когда меню нужно для навигации без полной перезагрузки страницы.

## Иконки

Иконки берутся из `@lucide/vue`. Используйте поле `lucideIcon` в моделях меню и импортируйте компоненты Lucide напрямую в остальном интерфейсе. Классы иконок OpenVue вроде `pi pi-*` не используются.

## Хлебные крошки

`AppLayout.vue` принимает проп `breadcrumbs` типа `MenuItem[]` и передаёт его активному макету. Макеты с верхней и боковой навигацией рендерят хлебные крошки, когда массив не пуст.

```vue
const breadcrumbs = [{ label: 'Reports' }]
```

## Состояние боковой панели

Макет с боковой навигацией сохраняет открытое состояние через SSR-безопасный помощник `useSsrStorage`:

```ts
import { useSsrStorage } from '@/composables/useSsrStorage'

const sidebarOpen = useSsrStorage('desktop-sidebar-open', true)
```

Значение читается из хранилища после монтирования, поэтому серверный рендер и первый клиентский рендер совпадают.
