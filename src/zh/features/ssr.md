# 服务端渲染

Inertia SSR 已配置并默认启用。

## 配置方式

除非 `INERTIA_SSR_ENABLED` 为 false，否则 `config/inertia.php` 会启用 SSR：

```php
'ssr' => [
    'enabled' => (bool) env('INERTIA_SSR_ENABLED', true),
    'url' => env('INERTIA_SSR_URL', 'http://127.0.0.1:13714'),
    'ensure_bundle_exists' => (bool) env('INERTIA_SSR_ENSURE_BUNDLE_EXISTS', true),
],
```

`vite.config.ts` 将 `resources/js/ssr.ts` 作为 SSR 入口，`package.json` 提供 `build:ssr` 脚本。

## 构建与运行

```bash
ddev npm run build:ssr
ddev artisan inertia:start-ssr
```

Inertia SSR 服务器默认监听 `127.0.0.1:13714`。服务器运行时，首次页面访问会在服务端渲染，然后在浏览器中 hydration。

`resources/js/ssr.ts` 使用 `theme: 'none'` 注册 OpenVue，因为 OpenVue 在 SSR 期间不渲染组件样式。客户端在 hydration 期间应用真实主题。颜色模式从 `colorScheme` cookie 读取，使服务端渲染与客户端一致。

## 禁用 SSR

要以纯客户端 Inertia SPA 运行，请设置：

```dotenv
INERTIA_SSR_ENABLED=false
```

如果完全不需要 SSR 入口，还可以从 Laravel Vite 插件中移除 `ssr` 选项、删除 `resources/js/ssr.ts`，并从 `package.json` 中移除 `build:ssr` 脚本。

当 SSR 服务不可用时，Inertia 会回退到客户端渲染。生产环境中，请使用 Supervisor 或 systemd 等进程管理器运行 SSR 服务器，并在前端部署后重启它。

## 何时使用 SSR

SSR 可改善公共页面的首屏绘制和 SEO。内部仪表盘和已认证应用通常可以不使用 SSR。修改共享属性、颜色模式处理或 OpenVue 主题后，请测试两种模式。
