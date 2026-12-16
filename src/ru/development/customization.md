# Кастомизация

## Переименование проекта

Измените имя проекта:

```bash
ddev config --project-name=your-project-name
ddev restart
```

Команда обновляет `name` в `.ddev/config.yaml`, и имя хоста проекта становится `your-project-name.ddev.site`. Старый проект остаётся в `ddev list` под прежним именем, а том базы сохраняет старое имя. Удалите устаревшую запись:

```bash
ddev stop --unlist your-old-project-name
```

Содержимое базы не переносится под новое имя проекта. Если данные нужно сохранить, выгрузите и импортируйте базу.

Затем обновите имя хоста и название приложения в `.env`:

```dotenv
APP_NAME="Your Application"
APP_URL=https://your-project-name.ddev.site
VITE_HOST_DOMAIN=your-project-name.ddev.site
```

После смены имени хоста перезапустите DDEV:

```bash
ddev restart
```

## Отключение регистрации

Удалите `Features::registration()` из массива `features` в `config/fortify.php`. Страница входа получает `canRegister` из `FortifyServiceProvider` и скрывает ссылку на регистрацию.

## Отключение двухфакторной аутентификации

Удалите `Features::twoFactorAuthentication()` из `config/fortify.php`, затем удалите маршрут настроек двухфакторной аутентификации из `routes/settings.php` и соответствующий пункт из страницы настроек.

## Удаление демонстрационных страниц

Маршруты `/` и `/dashboard` определены в `routes/web.php`. Замените их домашней страницей и панелью вашего приложения.

`config/fortify.php` перенаправляет пользователей после входа на `/dashboard` через параметр `home`. Обновите его, если удаляете этот маршрут.

## Локализация приложения

Сейчас интерфейс приложения доступен только на английском. Язык Laravel задаётся через `APP_LOCALE` и `APP_FALLBACK_LOCALE`; добавьте файлы переводов в `lang/` и замените строки интерфейса в Vue-компонентах, если нужен другой язык.

## Смена наборов символов шрифта Inter

По умолчанию Inter загружает только набор `latin`. Укажите в `.env` переменную `STARTER_KIT_FONT_SUBSETS` со списком наборов Google Fonts через запятую (`latin`, `latin-ext`, `cyrillic`, `cyrillic-ext`, `greek`, `greek-ext`, `vietnamese`) и перезапустите Vite:

```dotenv
STARTER_KIT_FONT_SUBSETS=latin,cyrillic
```

```bash
ddev vite restart
```

Команда `ddev artisan app:install` также спрашивает, какие наборы подключить; чтобы пропустить вопрос, передайте `--font-subsets=latin,cyrillic`.

## Смена макета по умолчанию

`resources/js/layouts/AppLayout.vue` по умолчанию использует макет с верхней навигацией. Чтобы использовать боковую навигацию во всём приложении, измените импорт на `@/layouts/app/SidebarLayout.vue`.

## Смена пресета темы по умолчанию

Обновите импорт пресета в `resources/js/app.ts` и значение по умолчанию в `resources/js/composables/useThemePreset.ts`. Подробнее — в разделе [Темы оформления](/ru/features/theming).
