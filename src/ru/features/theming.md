# Темы оформления

Стартовый набор использует styled-режим OpenVue с пользовательскими пресетами дизайн-токенов. Пресеты находятся в `resources/js/theme`.

## Доступные пресеты

| Пресет | Файл | Стиль |
| --- | --- | --- |
| Bootstrap | `bootstrap-preset.ts` | Оформление в стиле Bootstrap |
| Breeze | `breeze-preset.ts` | Оформление в духе Laravel Breeze |
| Enterprise | `enterprise-preset.ts` | Чистый корпоративный дизайн |
| Noir | `noir-preset.ts` | Минималистичный монохромный дизайн, используется по умолчанию |
| Warm | `warm-preset.ts` | Блочный дизайн с более тёплыми цветами |

## Выбор темы

Страница настроек внешнего вида `/settings/appearance` показывает список пресетов. Выбранный пресет сохраняется в `localStorage` под ключом `theme-preset` с помощью `useThemePreset()`.

Начальный пресет импортируется в `resources/js/app.ts`:

```ts
import themePreset from '@/theme/noir-preset'
```

Чтобы изменить пресет по умолчанию, обновите этот импорт и значение по умолчанию в `resources/js/composables/useThemePreset.ts`.

## Подключение OpenVue

Плагин OpenVue регистрируется в `app.ts` с выбранным пресетом и глобальными pass-through опциями:

```ts
.use(OpenVue, {
    theme: {
        preset: themePreset,
        options: {
            darkModeSelector: '.dark',
            cssLayer: {
                name: 'primevue',
                order: 'theme, base, primevue',
            },
        },
    },
    pt: globalPt,
})
```

CSS-слой по-прежнему называется `primevue`, потому что OpenVue сохраняет имя слоя PrimeVue для порядка Tailwind. Не переименовывайте слой без обновления конфигурации Tailwind и стилей.

## Цветовой режим

Светлый, тёмный и системный режимы обрабатывает `useSiteColorMode()`:

- Режим хранится в cookie `colorScheme`.
- `app.ts` передаёт цветовой режим в приложение Vue.
- `ssr.ts` читает значение cookie из начальной страницы Inertia, чтобы серверный рендер совпадал с клиентом.
- Cookie исключена из шифрования cookie Laravel в `bootstrap/app.php`.

## Собственные пресеты

Чтобы создать пресет:

1. Добавьте файл в `resources/js/theme`.
2. Экспортируйте объект пресета OpenVue на основе существующего пресета.
3. Зарегистрируйте его в `resources/js/composables/useThemePreset.ts`, чтобы он появился в настройках внешнего вида.
4. При необходимости сделайте его импортом по умолчанию в `resources/js/app.ts`.

Доступные дизайн-токены и структура пресета описаны в [документации OpenVue по темам](https://openvue.dev/).

## Tailwind CSS

Tailwind используется для разметки вокруг компонентов OpenVue, а не для переоформления внутренностей компонентов. Проект использует утилиты `tailwindcss-primeui` для тематических поверхностей, текста, границ и радиусов. Имя пакета — совместимое имя, сохранённое OpenVue.

Глобальные pass-through опции определены в `resources/js/theme/global-pt.ts`. Хелпер `ptViewMerge()` в `resources/js/utils/index.ts` объединяет глобальные и локальные классы через `tailwind-merge`.

## Серверный рендеринг

OpenVue не рендерит стили компонентов во время SSR. `resources/js/ssr.ts` регистрирует плагин с `theme: 'none'`; настоящая тема применяется на клиенте во время гидратации.
