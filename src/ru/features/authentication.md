# Аутентификация

Аутентификация использует [Laravel Fortify](https://laravel.com/docs/13.x/fortify) для маршрутов и действий бэкенда. Стартовый набор предоставляет страницы Inertia и макеты приложения.

## Включённые функции

Функции Fortify настраиваются в `config/fortify.php`:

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

Маршруты регистрирует Fortify. Чтобы их посмотреть, выполните:

```bash
ddev artisan route:list --path=login
ddev artisan route:list --path=settings
```

## Вход и регистрация

Пользователи входят по email. Регистрация создаёт пользователя через `App\Actions\Fortify\CreateNewUser` и перенаправляет на `/dashboard`, который требует подтверждённый email.

Обратные вызовы представлений Fortify в `app/Providers/FortifyServiceProvider.php` рендерят страницы из `resources/js/pages/auth`. Меняйте компонент Inertia или его пропсы там при кастомизации экрана.

## Подтверждение email и сброс пароля

Подтверждение email и сброс пароля используют встроенные уведомления Laravel. В локальной разработке письма перехватывает Mailpit.

Подтверждение пароля включено для чувствительных настроек аккаунта, включая настройку двухфакторной аутентификации.

## Профиль и пароль

Аутентифицированные пользователи могут обновлять имя и email, менять пароль и удалять аккаунт. Эти маршруты определены в `routes/settings.php`, а страницы находятся в `resources/js/pages/settings`.

`ProfileUpdateRequest` валидирует изменения профиля. При смене email отметка о подтверждении email сбрасывается.

## Общие данные пользователя

`HandleInertiaRequests` передаёт аутентифицированного пользователя как `App\Data\UserData` или `null`:

```php
'auth' => [
    'user' => Auth::check() ? UserData::from($request->user()) : null,
],
```

Используйте тип `SharedPageProps<T>` в Vue-страницах, чтобы пропсы соответствовали общей нагрузке.

## Ограничение попыток

Попытки входа ограничены пятью в минуту на email и IP-адрес. Попытки двухфакторной аутентификации ограничены пятью в минуту на сессию входа. Оба ограничителя настраиваются в `FortifyServiceProvider`.

## Двухфакторная аутентификация

Настройка, подтверждение, коды восстановления и проверка при входе описаны в разделе [Двухфакторная аутентификация](/ru/features/two-factor).
