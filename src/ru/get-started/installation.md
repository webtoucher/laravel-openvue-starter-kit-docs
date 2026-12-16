# Установка

## Требования

- [DDEV](https://ddev.com/) 1.25.6 или новее с Docker или Podman
- PHP и Composer 2 на хосте (необязательно; только для распаковки на хосте)

DDEV предоставляет PHP 8.6, Composer, Node.js и PostgreSQL 18 внутри контейнеров. При распаковке на хосте Composer используется только для загрузки файлов; подойдёт любая версия PHP, поддерживаемая Composer, потому что требования платформы на хосте игнорируются.

## Создание проекта

Рекомендуемый способ — распаковать стартовый набор через Composer на хосте, а все зависимости установить внутри DDEV:

```bash
composer create-project \
  --no-install --no-scripts --ignore-platform-reqs \
  webtoucher/laravel-openvue-starter-kit your-project-name
cd your-project-name
```

Если Composer на хосте не установлен, создайте проект средствами DDEV:

```bash
mkdir your-project-name && cd your-project-name
ddev config --project-type=laravel --docroot=public --php-version=8.6 --database=postgres:18
ddev composer create-project webtoucher/laravel-openvue-starter-kit .
ddev restart
```

## Настройка приложения

Для распаковки на хосте:

```bash
ddev start
cp .env.example .env
ddev composer install
ddev artisan key:generate
ddev artisan app:install
ddev npm install
ddev restart
```

При создании проекта средствами DDEV файл `.env` и ключ приложения создаются автоматически, поэтому продолжайте с:

```bash
ddev artisan app:install
ddev npm install
ddev restart
```

Vite запускается автоматически как демон DDEV после установки npm-зависимостей. После установки выполните `ddev restart`, чтобы DDEV применил конфигурацию установщика и запустил приложение, Vite и включённые дополнительные сервисы. Перезапустите Vite командой `ddev vite restart` после изменения `vite.config.ts` или значений Vite в `.env`.

## Дополнительные возможности

Команда `app:install` спрашивает, какие необязательные части включить. Чтобы пропустить вопросы, используйте флаги, например в CI:

```bash
ddev artisan app:install --examples --redis --redis-usage=cache,queue --octane --broadcasting --no-migrate --no-interaction
```

| Параметр | Описание |
| --- | --- |
| `--examples` / `--no-examples` | Установить примеры страниц с компонентами, маршруты и тесты |
| `--redis` / `--no-redis` | Настроить Redis |
| `--redis-usage=cache,queue,sessions` | Какие возможности Redis включить; подразумевает `--redis` |
| `--font-subsets=latin,cyrillic` | Наборы символов шрифта Inter |
| `--octane` / `--no-octane` | Настроить Laravel Octane с RoadRunner |
| `--broadcasting` / `--no-broadcasting` | Настроить Broadcasting с Laravel Reverb |
| `--migrate` / `--no-migrate` | Выполнить миграции базы данных |
| `--force` | Перезаписать существующие примеры, настройки Redis, Octane и Broadcasting |

Без флагов установщик использует значения по умолчанию: без примеров, набор `latin` шрифта Inter, без Redis, без Octane, без Broadcasting, миграции включены. Если Redis включён в DDEV, установщик копирует compose-файл Redis и просит выполнить `ddev restart`. Зависимость `predis/predis` добавляется в проект только при включении Redis. После включения Octane или Broadcasting также перезапустите DDEV. Подробнее см. [Laravel Octane](/ru/features/octane) и [Broadcasting](/ru/features/broadcasting).

## Адреса

| Сервис | Адрес |
| --- | --- |
| Приложение | `https://<project>.ddev.site` |
| Mailpit | `https://<project>.ddev.site:8026` |
| Vite | `https://<project>.ddev.site:5173` |

`<project>` — имя проекта DDEV, по умолчанию совпадает с именем каталога.

## Проверка установки

1. Откройте `https://<project>.ddev.site`.
2. Зарегистрируйте пользователя.
3. Откройте Mailpit по адресу `https://<project>.ddev.site:8026` и найдите письмо для подтверждения email.
4. Перейдите по ссылке из письма; приложение перенаправит на `/dashboard`.

![Панель после входа](/screenshots/dashboard.png)

## Окружение

`.env.example` уже настроен для DDEV и вычисляет имя хоста из имени проекта DDEV. Основные значения:

```dotenv
APP_URL=https://${DDEV_PROJECT}.ddev.site

DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=db
DB_USERNAME=db
DB_PASSWORD=db

VITE_APP_PORT=5173
VITE_HOST_DOMAIN=${DDEV_PROJECT}.ddev.site

STARTER_KIT_FONT_SUBSETS=latin
```

Файл `.env` содержит ключ приложения и локальные учётные данные и не попадает в репозиторий.

## Дальше

- [Разработка в DDEV](/ru/development/ddev)
- [Структура проекта](/ru/get-started/project-structure)
- [Добавление страницы](/ru/guide/add-a-page)
