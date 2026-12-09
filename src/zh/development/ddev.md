# 使用 DDEV 开发

DDEV 取代了上游的 Docker Compose 和 Laravel Sail 设置。项目配置位于 `.ddev/config.yaml`。

## DDEV 提供的内容

| 服务 | 配置 |
| --- | --- |
| Web 服务器 | nginx-fpm |
| PHP | 8.6 |
| 数据库 | PostgreSQL 18 |
| Node.js | 24 |
| Composer | 2 |
| Vite | 暴露端口 5172（HTTP）和 5173（HTTPS） |
| Mailpit | 暴露端口 8026（HTTPS） |

项目根目录即 DDEV 项目根目录，Web 文档根目录为 `public`。

## 日常命令

```bash
ddev start
ddev stop
ddev restart
ddev describe
ddev ssh
ddev logs
```

通过 DDEV 运行项目命令，确保它们在正确的容器中执行：

```bash
ddev composer install
ddev artisan migrate
ddev npm install
ddev npm run dev
```

对于没有 Composer 或 npm 脚本封装的二进制文件，使用 `ddev exec`：

```bash
ddev exec vendor/bin/pint
```

## 前端开发

在单独的终端中启动 Vite：

```bash
ddev npm run dev
```

浏览器通过 DDEV 路由器以 HTTPS 连接 Vite。因此 HMR 使用 `wss`，`vite.config.ts` 会根据 `APP_URL` 选择协议。如果修改项目主机名，请更新 `.env` 中的 `VITE_HOST_DOMAIN`；如果修改 Vite 暴露端口，请同时更新 `VITE_APP_PORT` 和 `.ddev/config.yaml` 中的 `web_extra_exposed_ports`。

如需同时运行队列监听器、日志查看器、Vite 和 TypeScript 转换器，使用：

```bash
ddev composer dev
```

## 质量检查

| 命令 | 用途 |
| --- | --- |
| `ddev composer test` | 运行 PHPUnit 测试套件 |
| `ddev composer analyse` | 运行 PHPStan 级别 8 |
| `ddev exec vendor/bin/pint` | 格式化 PHP 代码 |
| `ddev npm run typecheck` | 运行 `vue-tsc` |
| `ddev npm run lint` | 运行 ESLint 并自动修复 |
| `ddev npm run build` | 构建生产前端资源 |
| `ddev npm run build:ssr` | 构建客户端和 SSR 包 |

## 数据库访问

```bash
ddev psql
ddev describe
```

测试数据库由 DDEV 的 `post-start` 钩子自动创建。测试使用 `phpunit.xml` 中配置的 `testing` 数据库，不会影响开发数据。

## Mailpit

DDEV 将 Mailpit 路由到 <https://laravel-openvue-starter-kit.ddev.site:8026>。密码重置和邮箱验证邮件会显示在那里。
