# Theming

The starter kit uses OpenVue's styled mode with custom design-token presets. Presets live in `resources/js/theme`.

## Provided presets

| Preset | File | Style |
| --- | --- | --- |
| Bootstrap | `bootstrap-preset.ts` | Bootstrap-like appearance |
| Breeze | `breeze-preset.ts` | Laravel Breeze-inspired appearance |
| Enterprise | `enterprise-preset.ts` | Clean corporate design |
| Noir | `noir-preset.ts` | Minimal monochrome design, used by default |
| Warm | `warm-preset.ts` | Boxy design with warmer colors |

## Theme selection

The appearance settings page at `/settings/appearance` lists the presets. The selected preset is stored in `localStorage` under the `theme-preset` key by `useThemePreset()`.

The initial preset is imported in `resources/js/app.ts`:

```ts
import themePreset from '@/theme/noir-preset'
```

To change the default, update that import and the default value in `resources/js/composables/useThemePreset.ts`.

## OpenVue setup

The OpenVue plugin is registered in `app.ts` with the selected preset and global pass-through options:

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

The CSS layer is still named `primevue` because OpenVue preserves the PrimeVue layer name for Tailwind ordering. Keep the layer name unless you also update the Tailwind and stylesheet configuration.

## Color mode

Light, dark, and system modes are handled by `useSiteColorMode()`:

- The mode is stored in the `colorScheme` cookie.
- `app.ts` provides the color mode to the Vue application.
- `ssr.ts` reads the cookie value from the initial Inertia page so the server render matches the client.
- The cookie is excluded from Laravel cookie encryption in `bootstrap/app.php`.

## Custom presets

To create a preset:

1. Add a file to `resources/js/theme`.
2. Export an OpenVue preset object based on an existing preset.
3. Register it in `resources/js/composables/useThemePreset.ts` so it appears in the appearance settings.
4. Optionally make it the default import in `resources/js/app.ts`.

For the available design tokens and preset structure, see the [OpenVue theming documentation](https://openvue.dev/).

## Tailwind CSS

Tailwind is used for layout around OpenVue components, not for restyling component internals. The project uses `tailwindcss-primeui` utilities for theme-aware surfaces, text, borders, and radii. The package name is a compatibility name retained by OpenVue.

Global pass-through options are defined in `resources/js/theme/global-pt.ts`. The `ptViewMerge()` helper in `resources/js/utils/index.ts` merges global and local classes with `tailwind-merge`.

## Server-side rendering

OpenVue does not render component styles during SSR. `resources/js/ssr.ts` registers the plugin with `theme: 'none'`; the client applies the real theme during hydration.
