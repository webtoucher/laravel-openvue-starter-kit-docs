# Аутентификация

Аутентификация работает на [Laravel Fortify](https://laravel.com/docs/master/fortify). Fortify регистрирует серверные маршруты и контроллеры, а стартовый набор предоставляет Inertia-страницы для каждого сценария.

## Включённые возможности

Список возможностей находится в `config/fortify.php`:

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

Домашний путь после входа по умолчанию — `/dashboard`. Имена пользователей перед сохранением приводятся к нижнему регистру.

## Маршруты

| Метод | Путь | Назначение |
| --- | --- | --- |
| GET, POST | `/login` | Вход |
| GET, POST | `/register` | Регистрация |
| POST | `/logout` | Выход |
| GET, POST | `/forgot-password` | Запрос ссылки для сброса пароля |
| GET | `/reset-password/{token}` | Форма сброса пароля |
| POST | `/reset-password` | Сохранение нового пароля |
| GET | `/verify-email` | Напоминание о подтверждении email |
| GET | `/verify-email/{id}/{hash}` | Подтверждение email |
| POST | `/email/verification-notification` | Повторная отправка письма |
| GET, POST | `/confirm-password` | Подтверждение текущего пароля |
| GET, POST | `/two-factor-challenge` | Завершение входа с двухфакторной аутентификацией |
| GET | `/settings/profile` | Настройки профиля |
| PATCH | `/settings/profile` | Обновление профиля |
| DELETE | `/settings/profile` | Удаление аккаунта |
| GET | `/settings/password` | Настройки пароля |
| PUT | `/settings/password` | Обновление пароля |
| GET | `/settings/two-factor` | Настройки двухфакторной аутентификации |
| GET | `/settings/appearance` | Настройки внешнего вида |

Маршрут dashboard использует middleware `auth` и `verified`. Новый пользователь должен подтвердить email, прежде чем получит доступ к нему.

## Экраны Fortify

Обработчики представлений Fortify зарегистрированы в `app/Providers/FortifyServiceProvider.php`. Они рендерят следующие Inertia-страницы:

- `resources/js/pages/auth/Login.vue`
- `resources/js/pages/auth/Register.vue`
- `resources/js/pages/auth/ForgotPassword.vue`
- `resources/js/pages/auth/ResetPassword.vue`
- `resources/js/pages/auth/VerifyEmail.vue`
- `resources/js/pages/auth/ConfirmPassword.vue`
- `resources/js/pages/auth/TwoFactorChallenge.vue`

Чтобы изменить экран, обновите Inertia-компонент или его пропсы в провайдере.

## Общие данные пользователя

`HandleInertiaRequests` передаёт аутентифицированного пользователя как `App\Data\UserData` или `null`:

```php
'auth' => [
    'user' => Auth::check() ? UserData::from($request->user()) : null,
],
```

На фронтенде используйте тип `SharedPageProps<T>` из `@/types`, чтобы пропсы страницы соответствовали общей структуре.

## Профиль и пароль

Аутентифицированные пользователи могут:

- Изменить имя и email.
- Изменить пароль.
- Удалить аккаунт после подтверждения действия в модальном окне.

Обновление профиля использует `ProfileUpdateRequest`, обновление пароля — `PasswordController`. Маршруты настроек определены в `routes/settings.php`.

## Ограничение частоты запросов

Попытки входа ограничены пятью в минуту для каждой комбинации email и IP-адреса. Попытки двухфакторной аутентификации ограничены пятью в минуту на сессию входа. Оба лимитера настроены в `FortifyServiceProvider`.

## Двухфакторная аутентификация

Настройка, подтверждение, коды восстановления и вход с двухфакторной аутентификацией описаны в разделе [Двухфакторная аутентификация](/ru/features/two-factor).
