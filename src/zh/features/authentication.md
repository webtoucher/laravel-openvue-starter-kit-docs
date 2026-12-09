# 身份验证

身份验证由 [Laravel Fortify](https://laravel.com/docs/master/fortify) 提供支持。Fortify 注册后端路由和控制器，入门套件为每个流程提供 Inertia 页面。

## 启用的功能

功能列表位于 `config/fortify.php`：

```php
'features' => [
    Features::registration(),
    Features::resetPasswords(),
    Features::emailVerification(),
    Features::twoFactorAuthentication([
        'confirm' => true,
        'confirmPassword' => true,
    ]),
],
```

登录后的默认主页路径为 `/dashboard`，用户名在保存前会转换为小写。

## 路由

| 方法 | 路径 | 用途 |
| --- | --- | --- |
| GET, POST | `/login` | 登录 |
| GET, POST | `/register` | 注册 |
| POST | `/logout` | 退出登录 |
| GET, POST | `/forgot-password` | 请求密码重置链接 |
| GET | `/reset-password/{token}` | 显示重置表单 |
| POST | `/reset-password` | 保存新密码 |
| GET | `/verify-email` | 邮箱验证提示 |
| GET | `/verify-email/{id}/{hash}` | 验证邮箱地址 |
| POST | `/email/verification-notification` | 重新发送验证邮件 |
| GET, POST | `/confirm-password` | 确认当前密码 |
| GET, POST | `/two-factor-challenge` | 完成双因素登录 |
| GET | `/settings/profile` | 资料设置 |
| PATCH | `/settings/profile` | 更新资料 |
| DELETE | `/settings/profile` | 删除账户 |
| GET | `/settings/password` | 密码设置 |
| PUT | `/settings/password` | 更新密码 |
| GET | `/settings/two-factor` | 双因素认证设置 |
| GET | `/settings/appearance` | 外观设置 |

dashboard 路由使用 `auth` 和 `verified` 中间件。新注册用户必须先验证邮箱才能访问。

## Fortify 页面

Fortify 的视图回调注册在 `app/Providers/FortifyServiceProvider.php`，它们渲染以下 Inertia 页面：

- `resources/js/pages/auth/Login.vue`
- `resources/js/pages/auth/Register.vue`
- `resources/js/pages/auth/ForgotPassword.vue`
- `resources/js/pages/auth/ResetPassword.vue`
- `resources/js/pages/auth/VerifyEmail.vue`
- `resources/js/pages/auth/ConfirmPassword.vue`
- `resources/js/pages/auth/TwoFactorChallenge.vue`

需要自定义页面时，请在提供者中修改 Inertia 组件或其属性。

## 共享用户数据

`HandleInertiaRequests` 将已认证用户共享为 `App\Data\UserData` 或 `null`：

```php
'auth' => [
    'user' => Auth::check() ? UserData::from($request->user()) : null,
],
```

在前端使用 `@/types` 中的 `SharedPageProps<T>` 类型，确保页面属性与共享结构保持一致。

## 资料与密码

已认证用户可以：

- 更新姓名和邮箱。
- 更新密码。
- 在模态框中确认后删除账户。

资料更新使用 `ProfileUpdateRequest`，密码更新使用 `PasswordController`。设置路由定义在 `routes/settings.php`。

## 频率限制

登录尝试限制为每个邮箱和 IP 地址组合每分钟五次。双因素尝试限制为每个登录会话每分钟五次。两个限制器都在 `FortifyServiceProvider` 中配置。

## 双因素认证

双因素设置、确认、恢复代码和登录挑战记录在 [双因素认证](/zh/features/two-factor)。
