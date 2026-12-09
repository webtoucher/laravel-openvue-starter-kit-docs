# Theming

The starter kit uses OpenVue's styled mode with design-token presets. Presets live in `resources/js/theme`.

## Presets

The project includes Bootstrap, Breeze, Enterprise, Noir, and Warm presets. Noir is used by default.

`resources/js/components/ThemePresetSelector.vue` renders a select for switching presets. Mount it on a page if users should change presets; it is not mounted in the default pages. The selection is stored in `localStorage` by `useThemePreset()`.

The appearance page at `/settings/appearance` switches the color mode, not the preset.

## Change the default preset

The default preset is imported in `resources/js/app.ts`:

```ts
import themePreset from '@/theme/noir-preset'
```

Update that import and the default value in `resources/js/composables/useThemePreset.ts` to use a different preset.

## Add a preset

1. Add a preset file under `resources/js/theme`.
2. Export an OpenVue preset object based on an existing preset.
3. Register it in `resources/js/composables/useThemePreset.ts` so it appears in `ThemePresetSelector`.
4. Optionally make it the default import in `resources/js/app.ts`.

See the [OpenVue theming documentation](https://openvue.dev/) for the available design tokens.

## OpenVue setup

`resources/js/app.ts` registers OpenVue with the selected preset and global pass-through options:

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

The CSS layer is named `primevue` because OpenVue uses that layer for Tailwind ordering. If you rename it, update the Tailwind and stylesheet configuration as well.

## Color mode

Light, dark, and system modes are handled by `useSiteColorMode()`:

- The mode is stored in the `colorScheme` cookie.
- `app.ts` provides the mode to the Vue application.
- `ssr.ts` reads the cookie during server rendering so the first render matches the client.
- The cookie is excluded from Laravel cookie encryption in `bootstrap/app.php`.

![Appearance settings with the color mode selector](/screenshots/appearance.png)

## Tailwind and pass-through styles

Tailwind is used for layout around OpenVue components. `tailwindcss-primeui` provides theme-aware surface, text, border, and radius utilities.

Global pass-through options live in `resources/js/theme/global-pt.ts`. Pass `ptViewMerge` as the merge function so classes from the global options and the component are combined with `tailwind-merge`:

```vue
<script setup lang="ts">
import { ptViewMerge } from '@/utils'
</script>

<template>
    <Button :pt-options="{ mergeProps: ptViewMerge }" :pt="{ root: 'rounded-none' }" />
</template>
```

## SSR

OpenVue applies component styles on the client, so server-rendered pages hydrate with the real theme. See [Server-side rendering](/features/ssr).
