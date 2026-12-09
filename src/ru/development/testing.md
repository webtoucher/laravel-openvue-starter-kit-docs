# Тестирование

В проекте используются PHPUnit для бэкенда, помощники Inertia для проверки страниц и проверки TypeScript и ESLint для фронтенда.

## Команды

```bash
ddev composer test
ddev composer analyse
ddev npm run typecheck
ddev npm run lint
```

## Тестовая база данных

`phpunit.xml` использует отдельную базу `testing`. DDEV создаёт её автоматически через хук `post-start`, поэтому тесты не затрагивают данные разработки.

В тестах, которые пишут в базу, используйте `RefreshDatabase`. Полный пример есть в разделе [Добавление страницы](/ru/guide/add-a-page).

## Что покрыто тестами

Существующие feature-тесты покрывают регистрацию, вход, подтверждение email, сброс пароля, подтверждение пароля, обновление профиля и пароля, двухфакторную аутентификацию и ответы с ошибками.

## Тесты страниц

Для проверки компонента и его пропсов используйте утверждения Inertia:

```php
use Inertia\Testing\AssertableInertia as Assert;

$this->actingAs($user)
    ->get('/reports')
    ->assertOk()
    ->assertInertia(fn (Assert $page) => $page
        ->component('Reports/Index')
        ->has('reports', 2));
```

Полный пример есть в разделе [Добавление страницы](/ru/guide/add-a-page).

## Проверки фронтенда

`ddev npm run typecheck` запускает `vue-tsc --noEmit`. `ddev npm run lint` запускает ESLint и применяет исправления. Запускайте обе команды после изменения общих типов или Vue-компонентов.
