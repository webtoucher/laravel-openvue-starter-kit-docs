# 双因素认证

双因素认证使用 Fortify 的 TOTP 支持实现。`config/fortify.php` 中同时启用了确认和密码确认。

## 设置流程

1. 打开 `/settings/two-factor`。Fortify 会在显示页面前要求输入当前密码。
2. 页面显示二维码、手动设置密钥和六位确认码输入框。
3. 使用身份验证器应用扫描二维码，或手动输入设置密钥。
4. 输入六位验证码。输入第六位数字后，表单会自动提交。
5. 确认后，页面会显示恢复代码和成功 toast。

设置表单刻意没有 Continue 按钮。`resources/js/pages/settings/TwoFactor.vue` 监听验证码输入，当验证码达到六位且没有正在进行的请求时立即提交。

## 二维码静区

Fortify 生成二维码时没有外边距。模态框背景是深色的，二维码边缘的深色模块可能与背景融合，导致扫描不稳定。

因此，`TwoFactor.vue` 中的二维码包装元素添加了白色静区：

```vue
<div
    v-if="qrCode"
    class="mx-auto w-fit [border-radius:var(--p-card-border-radius)] border dynamic-border bg-white p-[20px] [&_svg]:block"
    v-html="qrCode"
/>
```

不要移除白色背景或内边距。手动输入设置密钥是备用方案，不能替代可扫描的二维码。

## 登录挑战

已确认双因素认证的用户登录后，Fortify 会重定向到 `/two-factor-challenge`。

- 在身份验证器模式下，六位验证码会自动提交，没有 Continue 按钮。
- 在恢复代码模式下，Continue 按钮会保留，因为恢复代码没有可用于触发自动提交的固定长度。

挑战行为位于 `resources/js/pages/auth/TwoFactorChallenge.vue`。

## 恢复代码

确认后可以使用恢复代码，也可以在双因素设置页面重新生成。请将它们保存在安全的地方。每个代码可在身份验证器不可用时使用一次来完成登录。

## 关键文件

| 文件 | 职责 |
| --- | --- |
| `config/fortify.php` | 启用带确认和密码确认的双因素认证 |
| `app/Http/Controllers/Settings/TwoFactorAuthenticationController.php` | 加载二维码、设置密钥和恢复代码 |
| `resources/js/pages/settings/TwoFactor.vue` | 设置、确认、恢复代码和禁用流程 |
| `resources/js/pages/auth/TwoFactorChallenge.vue` | 登录挑战 |
| `app/Providers/FortifyServiceProvider.php` | 双因素挑战视图和确认响应 |
