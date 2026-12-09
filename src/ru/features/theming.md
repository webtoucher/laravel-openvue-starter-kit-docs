# Темы оформления

Стартовый набор использует styled-режим OpenVue с пресетами дизайн-токенов. Пресеты находятся в `resources/js/theme`.

## Пресеты

В проект входят пресеты Bootstrap, Breeze, Enterprise, Noir и Warm. По умолчанию используется Noir.

`resources/js/components/ThemePresetSelector.vue` рендерит select для переключения пресетов. Добавьте его на страницу, если пользователи должны менять пресеты; по умолчанию он нигде не подключён. Выбор сохраняется в `localStorage` через `useThemePreset()`.

Страница внешнего вида `/settings/appearance` переключает цветовой режим, а не пресет.

## Смена пресета по умолчанию

Пресет по умолчанию импортируется в `resources/js/app.ts`:

```ts
import themePreset from '@/theme/noir-preset'
```

Чтобы использовать другой пресет, обновите этот импорт и значение по умолчанию в `resources/js/composables/useThemePreset.ts`.

## Добавление пресета

1. Добавьте файл пресета в `resources/js/theme`.
2. Экспортируйте объект пресета OpenVue на основе существующего пресета.
3. Зарегистрируйте его в `resources/js/composables/useThemePreset.ts`, чтобы он появился в `ThemePresetSelector`.
4. При необходимости сделайте его импортом по умолчанию в `resources/js/app.ts`.

Доступные дизайн-токены описаны в [документации OpenVue по темам](https://openvue.dev/).

## Настройка OpenVue

`resources/js/app.ts` регистрирует OpenVue с выбранным пресетом и глобальными pass-through-опциями:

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

CSS-слой называется `primevue`, потому что OpenVue использует этот слой для порядка Tailwind. Если вы его переименуете, обновите также конфигурацию Tailwind и стилей.

## Цветовой режим

Светлый, тёмный и системный режимы обрабатывает `useSiteColorMode()`:

- Режим хранится в cookie `colorScheme`.
- `app.ts` передаёт режим в приложение Vue.
- `ssr.ts` читает cookie при серверном рендеринге, чтобы первый рендер совпадал с клиентом.
- Cookie исключён из шифрования cookie Laravel в `bootstrap/app.php`.

![Настройки внешнего вида с выбором цветового режима](/screenshots/appearance.png)

## Tailwind и pass-through-стили

Tailwind используется для разметки вокруг компонентов OpenVue. `tailwindcss-primeui` предоставляет утилиты поверхности, текста, границ и скруглений с учётом темы.

Глобальные pass-through-опции находятся в `resources/js/theme/global-pt.ts`. Передайте `ptViewMerge` как функцию слияния, чтобы классы из глобальных опций и компонента объединялись через `tailwind-merge`:

```vue
<script setup lang="ts">
import { ptViewMerge } from '@/utils'
</script>

<template>
    <Button :pt-options="{ mergeProps: ptViewMerge }" :pt="{ root: 'rounded-none' }" />
</template>
```

## SSR

OpenVue применяет стили компонентов на клиенте, поэтому серверно отрендеренные страницы гидрируются с настоящей темой. См. раздел [Серверный рендеринг](/ru/features/ssr).
