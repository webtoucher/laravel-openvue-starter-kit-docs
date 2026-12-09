# Messaging and errors

The starter kit uses Inertia flash data and OpenVue `Message` and `Toast` components for user feedback.

## Flash messages

Server-driven messages are flashed with `Inertia::flash()`. The suffix of the flash key decides how the message is rendered:

| Key suffix | Rendering |
| --- | --- |
| `<severity>_message` | Inline, closable OpenVue `Message` |
| `<severity>_toast` | OpenVue `Toast` notification |

Supported severity prefixes are `success`, `info`, `warn`, `warning`, and `error`. Unknown prefixes fall back to `secondary`.

```php
Inertia::flash('success_toast', 'Changes saved');
Inertia::flash('warn_message', 'You are running low on tokens.');
```

Multiple messages can be flashed at once:

```php
Inertia::flash([
    'success_toast' => 'Account created',
    'info_message' => 'Next step: review your settings',
]);
```

## Where messages are rendered

- `resources/js/components/FlashMessages.vue` renders inline messages from `page.flash`.
- `resources/js/components/AppRoot.vue` listens for Inertia's global `flash` event and adds toasts.

`AppRoot.vue` wraps the entire Inertia application and also renders the global `<Toast position="bottom-right" />`. Keep server mutation success toasts centralized there; page callbacks should reset local UI state instead of duplicating the toast.

## Client-only toasts

For actions that never reach the server, such as copying a value to the clipboard, use `useToast()` from `openvue/usetoast` directly:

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

## Automatic error toasts

Inertia mutations normally show a full-page error modal for failed XHR responses. The starter kit replaces that behavior for Inertia requests:

- `4xx` responses produce a warning toast.
- `5xx` responses produce an error toast.
- Network failures produce a connection error toast.

This is implemented with the `respond()` exception callback in `bootstrap/app.php` and the `httpException` and `networkError` listeners in `AppRoot.vue`.

Error text and per-status messages are configured in `config/errors.php`. Statuses without a specific entry use the `4xx` or `5xx` defaults.

A `419` response redirects back with a `warn_message` flash instead of a toast. For non-Inertia GET requests, error responses render the `Error` Inertia page rather than a toast.

## Validation errors

`resources/js/components/InputErrors.vue` accepts either a string or an array of strings. Inertia commonly provides a single validation error as a string, so the component normalizes the value before rendering one `Message` per error:

```vue
<InputErrors :errors="form.errors.email" />
```

The normalization prevents a string from being iterated character by character, which would render one message per letter.
