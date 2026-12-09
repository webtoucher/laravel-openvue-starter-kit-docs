# Макеты и навигация

В приложении есть два основных макета для аутентифицированных страниц: с шапкой и с боковой панелью.

## Файлы макетов

| Файл | Назначение |
| --- | --- |
| `resources/js/layouts/AppLayout.vue` | Общая обёртка, используемая страницами |
| `resources/js/layouts/app/HeaderLayout.vue` | Макет с навигацией в шапке, используется по умолчанию |
| `resources/js/layouts/app/SidebarLayout.vue` | Макет с боковой навигацией |
| `resources/js/layouts/GuestAuthLayout.vue` | Страницы аутентификации |
| `resources/js/layouts/UserSettingsLayout.vue` | Страницы настроек пользователя |

## Смена макета по умолчанию

`AppLayout.vue` импортирует макет с шапкой:

```vue
import AppLayout from '@/layouts/app/HeaderLayout.vue'
```

Чтобы использовать боковую панель во всём приложении, измените импорт:

```vue
import AppLayout from '@/layouts/app/SidebarLayout.vue'
```

Также можно обойти обёртку на отдельной странице и импортировать нужный макет напрямую.

## Пункты меню

Пункты навигации собираются в `resources/js/composables/useAppLayout.ts`. Стартовый набор расширяет тип `MenuItem` OpenVue тремя полями:

```ts
export interface MenuItem extends OpenVueMenuItem {
    route?: string
    lucideIcon?: LucideIcon
    lucideIconClass?: string
    active?: boolean
}
```

Используйте `route` для внутренней навигации Inertia, а `url` — для внешних ссылок. Внутренние URL стройте через сгенерированный хелпер `route()` из `@/utils/route`; не хардкодьте их, если есть именованный маршрут.

```ts
import { route } from '@/utils/route'

{
    label: 'Dashboard',
    lucideIcon: LayoutGrid,
    route: route('dashboard'),
}
```

## Обёртки меню для Inertia

Компоненты в `resources/js/components/router-link-menus` оборачивают навигационные компоненты OpenVue и сохраняют SPA-навигацию Inertia:

- `Menu.vue`
- `Menubar.vue`
- `Breadcrumb.vue`
- `ContextMenu.vue`
- `PanelMenu.vue`
- `TabMenu.vue`
- `TieredMenu.vue`

Если у пункта есть `route`, обёртка рендерит Inertia `Link` вместо обычного якоря. Используйте эти обёртки вместо прямого импорта соответствующих компонентов OpenVue.

## Иконки

Иконки берутся из `@lucide/vue`. PrimeIcons не установлен. Используйте поле `lucideIcon` для моделей меню и рендерите компоненты Lucide напрямую в остальном UI. Не используйте классы `pi pi-*`.

## Хлебные крошки

`AppLayout.vue` принимает проп `breadcrumbs` типа `MenuItem[]` и передаёт его активному макету. Макеты с шапкой и боковой панелью рендерят хлебные крошки, когда массив не пуст.

## Особенности макета с шапкой

Макет с шапкой включает:

- Menubar для десктопа и мобильное выдвижное меню.
- Выпадающее меню пользователя с настройками и выходом.
- Flash-сообщения над содержимым страницы.
- Кнопку `ScrollTop` OpenVue.
- `useSsrStorage` для состояния боковой панели, где это применимо.

Макет с боковой панелью сохраняет состояние открытия между запросами с помощью того же SSR-безопасного хранилища.
