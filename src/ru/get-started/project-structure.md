# Структура проекта

Проект использует стандартную структуру Laravel. Основная работа идёт в каталогах `app`, `resources/js`, `routes` и `tests`.

```text
app/
  Actions/Fortify/             Создание пользователя и сброс пароля
  Data/                        Типизированные данные для фронтенда
  Http/Controllers/Settings/   Профиль, пароль и двухфакторная аутентификация
  Http/Middleware/             Общие пропсы Inertia
  Models/                      Модели Eloquent
  Providers/                   Fortify, TypeScript и провайдеры приложения
config/                        Конфигурация Laravel, Fortify, Inertia и ошибок
database/                      Миграции, фабрики и сидеры
resources/
  js/
    components/                Общие Vue-компоненты и обёртки меню
    composables/               Тема, макеты, SSR-хранилище и пагинация
    layouts/                   Макеты приложения, гостевых и настроечных страниц
    pages/                     Страницы Inertia
    theme/                     Пресеты OpenVue и глобальные pass-through настройки
    types/                     Общие типы и сгенерированные декларации
    app.ts, ssr.ts             Точки входа клиента и SSR
  views/app.blade.php          Корневой шаблон Inertia
routes/
  web.php                      Публичные и защищённые маршруты
  settings.php                 Маршруты настроек аккаунта
  console.php                  Консольные маршруты
tests/
  Feature/                     HTTP-тесты и тесты аутентификации
  Unit/                        Модульные тесты
.ddev/                         Конфигурация DDEV
```

## Сгенерированные файлы

`resources/js/types/generated.d.ts` и `resources/js/utils/route.ts` генерируются автоматически. После изменения Data-классов или маршрутов выполните:

```bash
ddev artisan typescript:transform
```

## Куда добавлять код

- Новая страница — в `resources/js/pages`.
- Контроллер — в `app/Http/Controllers`.
- Типизированный ответ — в `app/Data`.
- Маршруты — в `routes/web.php` или `routes/settings.php`.
- Пункты меню — в `resources/js/composables/useAppLayout.ts`.

Полный сценарий описан в разделе [Добавление страницы](/ru/guide/add-a-page).
