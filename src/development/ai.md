# AI tooling

The starter kit does not ship an AI client configuration because editor and agent preferences vary. It does include [Laravel Boost](https://laravel.com/docs/13.x/boost) as a development dependency, along with project instructions in `AGENTS.md`.

## Laravel Boost

Boost exposes an MCP server that gives an agent application-specific tools and version-aware Laravel documentation:

```bash
ddev artisan boost:mcp
```

A typical local MCP entry for a client that runs commands from the project root:

```json
{
    "mcp": {
        "laravel-boost": {
            "type": "local",
            "enabled": true,
            "command": ["ddev", "artisan", "boost:mcp"]
        }
    }
}
```

If your MCP client runs inside the DDEV web container, use `php artisan boost:mcp` instead.

## Working with OpenVue

There is no separate OpenVue MCP server configured in this project. Give the agent the [OpenVue documentation](https://openvue.dev/) and let it inspect the installed package types under `node_modules/openvue` when component details matter.

OpenVue keeps the PrimeVue 4 API. When asking an agent to change UI code, state explicitly that the project uses OpenVue, not PrimeVue, and that:

- Components are auto-imported through `@openvue/auto-import-resolver`.
- Theme presets live in `resources/js/theme`.
- Icons come from `@lucide/vue`, not PrimeIcons.
- Menu wrappers live in `resources/js/components/router-link-menus`.

## Project rules

Boost can record project rules for scoped paths. Keep the generated rule files in version control so every teammate and agent receives the same conventions. The root `AGENTS.md` also documents the three-language documentation requirement and staging rules.

## Before changing types

Shared Inertia props and frontend contracts are generated. Ask the agent to run:

```bash
ddev artisan typescript:transform
```

after changing Data classes or route signatures. Do not hand-edit `resources/js/types/generated.d.ts` or `resources/js/utils/route.ts`.
