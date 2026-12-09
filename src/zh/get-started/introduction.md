# 简介

本文档介绍 `webtoucher/laravel-openvue-starter-kit`，即 Laravel + PrimeVue 入门套件的分支。该分支保留了原项目以身份验证为核心的结构，同时更新了技术栈：

- PrimeVue 已替换为 [OpenVue](https://openvue.dev/)，这是由社区维护的 PrimeVue 4 延续版本。
- Docker Compose 和 Laravel Sail 已替换为 [DDEV](https://ddev.com/)。
- MySQL 已替换为 PostgreSQL 18。
- Laravel、PHP、Node.js 和前端工具链均已升级。

上游文档描述的是 PrimeVue 版本。本站记录当前分支。

## 技术栈

| 领域 | 版本 |
| --- | --- |
| PHP | 8.6 |
| Laravel | 13.15 |
| Laravel Fortify | 1.36 |
| Inertia.js | 3 |
| Vue | 3.5 |
| OpenVue | 1.2 |
| Tailwind CSS | 4.3 |
| PostgreSQL | 18 |
| Node.js | 24 |
| PHPStan / Larastan | 2.1 / 3.4，级别 8 |
| PHPUnit | 13 |

## 包含内容

- 完整的 Laravel Fortify 身份验证流程：登录、注册、密码重置、邮箱验证、密码确认和双因素认证。
- 用户资料区域，可更新姓名、邮箱和密码，并可删除账户。
- 双因素认证，包含二维码设置、手动设置密钥、恢复代码以及六位验证码自动提交。
- 浅色、深色和系统颜色模式，保存在 cookie 中。
- 五套 OpenVue 主题预设，以及外观设置中的预设选择器。
- 为 OpenVue 菜单、menubar、面包屑、标签页、分级菜单、上下文菜单和面板菜单提供的 Inertia 包装组件。
- `usePaginatedData()` 和 `usePaginatedDataTable()` 组合式函数，用于服务端分页、筛选和排序。
- 使用 `spatie/laravel-data` 和 `spatie/laravel-typescript-transformer` 实现端到端类型安全。
- flash 消息可渲染为内联 OpenVue `Message` 或 `Toast` 通知。
- 集中式错误处理，在 Inertia 变更请求失败时将 4xx 和 5xx 错误显示为 toast。
- 开箱即用的服务端渲染。
- 适用于 PHP 8.6、PostgreSQL 18、Node.js 24、Vite 和 Mailpit 的 DDEV 配置。
- PHPStan 级别 8、PHPUnit、Pint、ESLint 和 TypeScript 检查。

## 兼容性说明

部分内部名称仍使用 PrimeVue 的写法，因为 OpenVue 保留了 PrimeVue 的 API 和包结构：

- Tailwind 集成包仍命名为 `tailwindcss-primeui`。
- `resources/js/app.ts` 中的 CSS 层名称仍为 `primevue`。
- 自动导入解析器仍以 `PrimeVueResolver` 的名称从 `@openvue/auto-import-resolver` 导入。

这些名称是有意保留的。新应用代码应使用 OpenVue 的导入和组件。

## 文档语言

本站提供英语、俄语和中文。使用导航栏中的语言选择器切换。修改文档时，请在同一次变更中更新三个语言版本。
