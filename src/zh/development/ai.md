# AI 工具

入门套件不附带 AI 客户端配置，因为编辑器和智能体的偏好各不相同。不过，项目中包含 [Laravel Boost](https://laravel.com/docs/13.x/boost) 开发依赖，并在 `AGENTS.md` 中记录了项目规则。

## Laravel Boost

Boost 提供一个 MCP 服务器，为智能体提供应用专属工具和对应版本的 Laravel 文档：

```bash
ddev artisan boost:mcp
```

从项目根目录运行命令的 MCP 客户端可使用如下配置：

```json
{
    "mcp": {
        "laravel-boost": {
            "type": "local",
            "enabled": true,
            "command": ["ddev", "artisan", "boost:mcp"]
        }
    }
}
```

如果 MCP 客户端运行在 DDEV Web 容器内，请使用 `php artisan boost:mcp`。

## 使用 OpenVue

项目没有配置单独的 OpenVue MCP 服务器。向智能体提供 [OpenVue 文档](https://openvue.dev/)，并在需要组件细节时允许它检查 `node_modules/openvue` 中已安装包的类型。

OpenVue 保留了 PrimeVue 4 的 API。要求智能体修改 UI 时，请明确说明项目使用 OpenVue 而不是 PrimeVue，并注意：

- 组件通过 `@openvue/auto-import-resolver` 自动导入。
- 主题预设位于 `resources/js/theme`。
- 图标来自 `@lucide/vue`，不是 PrimeIcons。
- 菜单包装组件位于 `resources/js/components/router-link-menus`。

## 项目规则

Boost 可以为特定路径记录项目规则。请将生成的规则文件纳入版本控制，让所有团队成员和智能体遵循相同约定。根目录的 `AGENTS.md` 还记录了三语文档要求和暂存规则。

## 修改类型之前

共享 Inertia 属性和前端契约是自动生成的。修改 Data 类或路由签名后，请让智能体运行：

```bash
ddev artisan typescript:transform
```

不要手动编辑 `resources/js/types/generated.d.ts` 或 `resources/js/utils/route.ts`。
