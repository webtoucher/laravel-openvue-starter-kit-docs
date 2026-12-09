# 主题

入门套件使用 OpenVue 的 styled 模式和自定义设计令牌预设。预设位于 `resources/js/theme`。

## 提供的预设

| 预设 | 文件 | 风格 |
| --- | --- | --- |
| Bootstrap | `bootstrap-preset.ts` | Bootstrap 风格外观 |
| Breeze | `breeze-preset.ts` | 受 Laravel Breeze 启发的风格 |
| Enterprise | `enterprise-preset.ts` | 简洁的企业设计 |
| Noir | `noir-preset.ts` | 极简单色设计，默认使用 |
| Warm | `warm-preset.ts` | 更温暖配色的块状设计 |

## 主题选择

`/settings/appearance` 外观设置页面列出所有预设。`useThemePreset()` 会将选中的预设保存到 `localStorage` 的 `theme-preset` 键中。

初始预设在 `resources/js/app.ts` 中导入：

```ts
import themePreset from '@/theme/noir-preset'
```

要修改默认值，请更新该导入以及 `resources/js/composables/useThemePreset.ts` 中的默认值。

## OpenVue 配置

OpenVue 插件在 `app.ts` 中注册，并使用选中的预设和全局透传选项：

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

CSS 层名称仍为 `primevue`，因为 OpenVue 保留了 PrimeVue 的层名称以维持 Tailwind 顺序。除非同时更新 Tailwind 和样式表配置，否则不要修改层名称。

## 颜色模式

浅色、深色和系统模式由 `useSiteColorMode()` 处理：

- 模式保存在 `colorScheme` cookie 中。
- `app.ts` 将颜色模式提供给 Vue 应用。
- `ssr.ts` 从初始 Inertia 页面读取 cookie 值，使服务端渲染与客户端一致。
- 该 cookie 在 `bootstrap/app.php` 中被排除在 Laravel cookie 加密之外。

## 自定义预设

创建预设的步骤：

1. 在 `resources/js/theme` 中添加文件。
2. 基于现有预设导出一个 OpenVue 预设对象。
3. 在 `resources/js/composables/useThemePreset.ts` 中注册，使其出现在外观设置中。
4. 如需设为默认，请在 `resources/js/app.ts` 中修改导入。

可用设计令牌和预设结构请参阅 [OpenVue 主题文档](https://openvue.dev/)。

## Tailwind CSS

Tailwind 用于 OpenVue 组件周围的布局，而不是重新设计组件内部。项目使用 `tailwindcss-primeui` 工具类处理主题感知的表面、文本、边框和圆角。该包名是 OpenVue 保留的兼容名称。

全局透传选项定义在 `resources/js/theme/global-pt.ts`。`resources/js/utils/index.ts` 中的 `ptViewMerge()` 辅助函数使用 `tailwind-merge` 合并全局和局部类。

## 服务端渲染

OpenVue 在 SSR 期间不渲染组件样式。`resources/js/ssr.ts` 使用 `theme: 'none'` 注册插件；客户端在 hydration 期间应用真实主题。
