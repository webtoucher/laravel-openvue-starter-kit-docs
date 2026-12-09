# 消息与错误

入门套件使用 Inertia flash 数据和 OpenVue `Message` 与 `Toast` 组件向用户提供反馈。

## Flash 消息

服务端消息通过 `Inertia::flash()` 传递。flash 键的后缀决定渲染方式：

| 键后缀 | 渲染方式 |
| --- | --- |
| `<severity>_message` | 内联、可关闭的 OpenVue `Message` |
| `<severity>_toast` | OpenVue `Toast` 通知 |

支持的严重级别前缀为 `success`、`info`、`warn`、`warning` 和 `error`。未知前缀会回退为 `secondary`。

```php
Inertia::flash('success_toast', '更改已保存');
Inertia::flash('warn_message', '您的令牌即将用完。');
```

可以一次传递多条消息：

```php
Inertia::flash([
    'success_toast' => '账户已创建',
    'info_message' => '下一步：检查您的设置',
]);
```

## 消息渲染位置

- `resources/js/components/FlashMessages.vue` 从 `page.flash` 渲染内联消息。
- `resources/js/components/AppRoot.vue` 监听 Inertia 的全局 `flash` 事件并添加 toast。

`AppRoot.vue` 包装整个 Inertia 应用，并渲染全局 `<Toast position="bottom-right" />`。服务端变更成功 toast 应集中在这里；页面回调应重置本地 UI 状态，而不是重复添加 toast。

## 仅客户端 toast

对于不会到达服务器的操作，例如复制到剪贴板，直接使用 `openvue/usetoast` 中的 `useToast()`：

```ts
import { useToast } from 'openvue/usetoast'

const toast = useToast()

toast.add({
    severity: 'success',
    summary: '已复制',
    detail: '值已复制到剪贴板。',
    life: 3000,
})
```

## 自动错误 toast

Inertia 变更请求失败时通常会显示全屏错误模态框。对于 Inertia 请求，入门套件替换了该行为：

- `4xx` 响应显示警告 toast。
- `5xx` 响应显示错误 toast。
- 网络失败显示连接错误 toast。

该功能由 `bootstrap/app.php` 中的 `respond()` 异常回调以及 `AppRoot.vue` 中的 `httpException` 和 `networkError` 监听器实现。

错误文本和特定状态码消息在 `config/errors.php` 中配置。没有单独配置的状态码使用 `4xx` 或 `5xx` 默认值。

`419` 响应会带 `warn_message` flash 重定向回来，而不是显示 toast。对于非 Inertia 的 GET 请求，错误响应会渲染 `Error` Inertia 页面。

## 验证错误

`resources/js/components/InputErrors.vue` 接受字符串或字符串数组。Inertia 通常将单个验证错误作为字符串提供，因此组件会先规范化值，再为每个错误渲染一个 `Message`：

```vue
<InputErrors :errors="form.errors.email" />
```

规范化可防止字符串被逐字符遍历，否则会为每个字母渲染一条消息。
