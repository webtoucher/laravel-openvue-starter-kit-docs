# Сообщения и ошибки

Стартовый набор использует flash-данные Inertia и компоненты `Message` и `Toast` из OpenVue для обратной связи пользователю.

## Flash-сообщения

Серверные сообщения передаются через `Inertia::flash()`. От суффикса ключа зависит, как отрисуется сообщение:

| Суффикс ключа | Отображение |
| --- | --- |
| `_message` | Встроенный `Message` с возможностью закрыть |
| `_toast` | Всплывающее уведомление |

Префикс серьёзности может быть `success`, `info`, `warn`, `warning` или `error`. Неизвестные префиксы используют серьёзность `secondary`.

```php
Inertia::flash('success_toast', 'Changes saved');
Inertia::flash('warn_message', 'You are running low on tokens.');

Inertia::flash([
    'success_toast' => 'Account created',
    'info_message' => 'Next step: review your settings',
]);
```

`resources/js/components/FlashMessages.vue` рендерит встроенные сообщения из `page.flash`. `resources/js/components/AppRoot.vue` слушает глобальное событие flash в Inertia и добавляет тосты. Тосты после серверных изменений обрабатываются в `AppRoot.vue`; колбэки страниц должны обновлять только локальное состояние интерфейса.

## Тосты только на клиенте

Для действий, которые не обращаются к серверу, используйте `useToast()` напрямую:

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

## Ответы с ошибками

Для изменений через Inertia приложение заменяет стандартное модальное окно ошибок Inertia на тосты:

- Ответы `4xx` показывают предупреждающий тост.
- Ответы `5xx` показывают тост с ошибкой.
- Сетевые сбои показывают тост о потере соединения.

Это поведение реализуют колбэк `respond()` в `bootstrap/app.php` и обработчики `httpException` и `networkError` в `AppRoot.vue`.

Текст ошибок и серьёзность настраиваются в `config/errors.php`. В файле есть значения по умолчанию для диапазонов 4xx и 5xx и отдельные записи для `401`, `403`, `404`, `419`, `429`, `500` и `503`. Сокращённый пример:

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

Ответ `419` перенаправляет назад с flash-сообщением `warn_message`. Ошибки `GET` вне Inertia рендерят страницу `Error`.

## Ошибки валидации

`InputErrors.vue` принимает строку или массив строк и рендерит по одному сообщению на ошибку:

```vue
<InputErrors :errors="form.errors.email" />
```
