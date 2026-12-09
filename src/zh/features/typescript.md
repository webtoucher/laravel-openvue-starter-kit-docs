# TypeScript 与数据

PHP 负载使用 `spatie/laravel-data` 进行类型化，前端契约通过 `spatie/laravel-typescript-transformer` 生成。

## Data 类

共享的结构化负载位于 `app/Data`。使用 `#[TypeScript]` 标记类，使其包含在生成的声明中：

```php
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class UserData extends Data
{
    public function __construct(
        public int $id,
        public string $name,
        public string $email,
        public ?string $emailVerifiedAt,
    ) {
    }
}
```

`UserData` 由 `HandleInertiaRequests` 共享为 `auth.user`。

## 转换器配置

`App\Providers\TypeScriptTransformerServiceProvider` 配置了：

- 转换目录：`app/Data`。
- 输出目录：`resources/js/types`。
- Writer：`generated.d.ts`。
- 路由辅助函数输出：`resources/js/utils/route.ts`。
- 将 Carbon 值替换为 `string`。

修改 Data 类或路由签名后，运行转换器：

```bash
ddev artisan typescript:transform
```

`ddev composer dev` 也会以监听模式运行转换器。

不要手动编辑 `resources/js/types/generated.d.ts` 或 `resources/js/utils/route.ts`。它们是生成文件。

## 共享页面属性

为页面属性使用 `@/types` 中的 `SharedPageProps<T>`：

```ts
import type { SharedPageProps } from '@/types'

defineProps<SharedPageProps<{
    contacts: LengthAwarePaginator<App.Data.ContactData>
}>>()
```

共享结构包含：

- `colorScheme`
- `currentRouteName`
- `auth.user`
- `queryParams`

修改共享负载时，请保持 `SharedPageProps` 与 `HandleInertiaRequests` 一致。

## 分页数据

为 Laravel 分页器使用 `LengthAwarePaginator<T>` 类型。如果将分页器项目转换为 Data 对象，请转换项目并注明泛型类型：

```php
$contacts = $request->user()
    ->contacts()
    ->paginate()
    ->through(fn (Contact $contact) => ContactData::from($contact));
```

然后在前端将属性类型写为 `LengthAwarePaginator<App.Data.ContactData>`。

## 路由辅助函数

从 `@/utils/route` 导入命名路由：

```ts
import { route } from '@/utils/route'

route('dashboard')
route('profile.edit')
```

该辅助函数根据 Laravel 路由生成。路由签名变化时请重新生成。

## 类型检查

```bash
ddev npm run typecheck
```

该命令运行 `vue-tsc --noEmit`。提交 pull request 前，请与 PHPStan 一起运行。
