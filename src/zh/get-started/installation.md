# 安装

## 环境要求

- 已安装 [DDEV](https://ddev.com/)，并可使用 Docker 或 Podman
- Git

主机上不需要安装 PHP、Composer、Node.js 或 PostgreSQL。DDEV 会在项目容器中提供 PHP 8.6、Composer、Node.js 24 和 PostgreSQL 18。

## 克隆项目

```bash
git clone git@github.com:webtoucher/laravel-openvue-starter-kit.git your-project-name
cd your-project-name
```

也可以从 GitHub 模板创建新仓库，或下载 ZIP 压缩包。

## 设置应用

```bash
ddev start
ddev composer install
cp .env.example .env
ddev artisan key:generate
ddev artisan migrate
ddev npm install
ddev npm run dev
```

最后一条命令会启动 Vite 开发服务器。开发前端时，该进程需要保持运行。

## URL

| 服务 | URL |
| --- | --- |
| 应用 | <https://laravel-openvue-starter-kit.ddev.site> |
| Mailpit | <https://laravel-openvue-starter-kit.ddev.site:8026> |
| Vite | <https://laravel-openvue-starter-kit.ddev.site:5173> |

如果你重命名项目或修改 DDEV 主机名，请同步更新 `.env` 中的 `APP_URL`、`VITE_HOST_DOMAIN` 和 `VITE_APP_PORT`。

## 环境配置

示例环境文件已针对 DDEV 配置好：

```dotenv
APP_URL=https://laravel-openvue-starter-kit.ddev.site

DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=db
DB_USERNAME=db
DB_PASSWORD=db

VITE_APP_PORT=5173
VITE_HOST_DOMAIN=laravel-openvue-starter-kit.ddev.site
```

不要将 `.env` 纳入版本控制。它包含应用密钥和本地凭据。

## 数据库

DDEV 根据 `.env` 创建主数据库。`.ddev/config.yaml` 中的 `post-start` 钩子还会创建一个独立的 `testing` 数据库，供 `phpunit.xml` 使用。

```bash
ddev psql
ddev describe
```

## 邮件

Mailpit 会捕获发出的邮件。触发密码重置或邮箱验证邮件后，打开 <https://laravel-openvue-starter-kit.ddev.site:8026> 查看。

## 下一步

- 阅读 [使用 DDEV 开发](/zh/development/ddev)，了解日常工作流程。
- 查看 [身份验证](/zh/features/authentication) 和 [双因素认证](/zh/features/two-factor)。
- 修改共享 Inertia 属性前，请先阅读 [TypeScript 与数据](/zh/features/typescript)。
