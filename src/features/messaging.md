# Messaging & errors

The starter kit uses Inertia flash data and OpenVue `Message` and `Toast` components for user feedback.

## Flash messages

Server messages are flashed with `Inertia::flash()`. The suffix of the flash key controls how the message is rendered:

| Key suffix | Rendering |
| --- | --- |
| `_message` | Inline, closable `Message` |
| `_toast` | Toast notification |

The severity prefix can be `success`, `info`, `warn`, `warning`, or `error`. Unknown prefixes use the `secondary` severity.

```php
Inertia::flash('success_toast', 'Changes saved');
Inertia::flash('warn_message', 'You are running low on tokens.');

Inertia::flash([
    'success_toast' => 'Account created',
    'info_message' => 'Next step: review your settings',
]);
```

`resources/js/components/FlashMessages.vue` renders inline messages from `page.flash`. `resources/js/components/AppRoot.vue` listens for Inertia's global flash event and adds toasts. Server mutation toasts are handled in `AppRoot.vue`; page callbacks should only update local UI state.

## Client-only toasts

For actions that do not reach the server, use `useToast()` directly:

```ts
import { useToast } from 'openvue/usetoast'

const toast = useToast()

toast.add({
    severity: 'success',
    summary: 'Copied',
    detail: 'The value was copied to the clipboard.',
    life: 3000,
})
```

## Error responses

For Inertia mutations, the application replaces Inertia's default error modal with toasts:

- `4xx` responses produce a warning toast.
- `5xx` responses produce an error toast.
- Network failures produce a connection error toast.

This behavior is implemented by the `respond()` callback in `bootstrap/app.php` and the `httpException` and `networkError` listeners in `AppRoot.vue`.

Error text and severity are configured in `config/errors.php`. The file has defaults for whole 4xx and 5xx ranges and per-status entries for `401`, `403`, `404`, `419`, `429`, `500`, and `503`. A shortened version:

```php
return [
    'defaults' => [
        '4xx' => [
            'detail' => 'Sorry, your request could not be completed.',
            'severity' => 'warn',
        ],
        '5xx' => [
            'detail' => 'Whoops, something went wrong on our end. Please try again.',
            'severity' => 'error',
        ],
    ],
    'statuses' => [
        404 => [
            'detail' => 'Sorry, the resource you are looking for could not be found.',
            'severity' => 'warn',
        ],
    ],
];
```

A `419` response redirects back with a `warn_message` flash. Non-Inertia `GET` errors render the `Error` page.

## Validation errors

`InputErrors.vue` accepts a string or an array of strings and renders one message per error:

```vue
<InputErrors :errors="form.errors.email" />
```
