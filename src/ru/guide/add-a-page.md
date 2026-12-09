# Добавление страницы

В этом руководстве мы добавим защищённую страницу `/reports` с контроллером, типизированными данными, Vue-страницей, пунктом меню и тестом.

## 1. Создайте Data-класс

Data-классы описывают структуру данных, которая передаётся в TypeScript.

`app/Data/ReportData.php`

```php
<?php

namespace App\Data;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class ReportData extends Data
{
    public function __construct(
        public string $name,
        public int $value,
    ) {
    }
}
```

## 2. Создайте контроллер

`app/Http/Controllers/ReportController.php`

```php
<?php

namespace App\Http\Controllers;

use App\Data\ReportData;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function index(): Response
    {
        $reports = collect([
            ['name' => 'Monthly revenue', 'value' => 12800],
            ['name' => 'Active users', 'value' => 342],
        ])->map(fn (array $report) => new ReportData(...$report));

        return Inertia::render('Reports/Index', [
            'reports' => $reports,
        ]);
    }
}
```

## 3. Зарегистрируйте маршрут

`routes/web.php`

```php
use App\Http\Controllers\ReportController;
use Illuminate\Support\Facades\Route;

Route::get('/reports', [ReportController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('reports.index');
```

## 4. Сгенерируйте TypeScript-декларации

```bash
ddev artisan typescript:transform
```

Тип `App.Data.ReportData` появится в `resources/js/types/generated.d.ts`. Файл создаётся трансформером.

## 5. Создайте Vue-страницу

`resources/js/pages/Reports/Index.vue`

```vue
<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
import type { SharedPageProps } from '@/types'

defineProps<SharedPageProps<{
    reports: App.Data.ReportData[]
}>>()

const breadcrumbs = [{ label: 'Reports' }]
</script>

<template>
    <AppLayout title="Reports" :breadcrumbs>
        <ul class="m-0 list-none p-0">
            <li
                v-for="report in reports"
                :key="report.name"
                class="mb-3 flex items-center justify-between rounded-border border border-surface p-4"
            >
                <span>{{ report.name }}</span>
                <strong>{{ report.value }}</strong>
            </li>
        </ul>
    </AppLayout>
</template>
```

## 6. Добавьте пункт меню

`resources/js/composables/useAppLayout.ts`

```ts
{
    key: 'reports',
    label: 'Reports',
    lucideIcon: ChartColumn,
    route: route('reports.index'),
    active: currentRoute.value === 'reports.index',
},
```

Импортируйте иконку из `@lucide/vue` и добавьте элемент в массив `menuItems`.

## 7. Добавьте тест

`tests/Feature/ReportTest.php`

```php
<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ReportTest extends TestCase
{
    use RefreshDatabase;

    public function test_reports_page_lists_reports(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/reports')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Reports/Index')
                ->has('reports', 2)
                ->where('reports.0.name', 'Monthly revenue'));
    }
}
```

## 8. Запустите проверки

```bash
ddev artisan test --filter=ReportTest
ddev npm run typecheck
ddev npm run lint
```
