import { defineConfig } from 'vitepress'

const base = '/laravel-openvue-starter-kit-docs/'
const outlineLevel: [number, number] = [2, 3]
const outline = { level: outlineLevel }

const enNav = [
    { text: 'Guide', link: '/guide/add-a-page' },
    { text: 'Features', link: '/features/authentication' },
    { text: 'Laravel Docs', link: 'https://laravel.com/docs/13.x' },
    { text: 'OpenVue Docs', link: 'https://openvue.dev/' },
]

const ruNav = [
    { text: 'Руководство', link: '/ru/guide/add-a-page' },
    { text: 'Возможности', link: '/ru/features/authentication' },
    { text: 'Документация Laravel', link: 'https://laravel.com/docs/13.x' },
    { text: 'Документация OpenVue', link: 'https://openvue.dev/' },
]

const enSidebar = [
    {
        text: 'Get Started',
        items: [
            { text: 'Introduction', link: '/get-started/introduction' },
            { text: 'Installation', link: '/get-started/installation' },
            { text: 'Project structure', link: '/get-started/project-structure' },
        ],
    },
    {
        text: 'Guide',
        items: [
            { text: 'Add a page', link: '/guide/add-a-page' },
        ],
    },
    {
        text: 'Development',
        items: [
            { text: 'DDEV', link: '/development/ddev' },
            { text: 'Testing', link: '/development/testing' },
            { text: 'Customization', link: '/development/customization' },
            { text: 'Deployment', link: '/development/deployment' },
        ],
    },
    {
        text: 'Features',
        items: [
            { text: 'Authentication', link: '/features/authentication' },
            { text: 'Two-factor authentication', link: '/features/two-factor' },
            { text: 'Theming', link: '/features/theming' },
            { text: 'Layouts & navigation', link: '/features/layouts' },
            { text: 'Messaging & errors', link: '/features/messaging' },
            { text: 'TypeScript & data', link: '/features/typescript' },
            { text: 'Pagination', link: '/features/pagination' },
            { text: 'Server-side rendering', link: '/features/ssr' },
            { text: 'Laravel Octane', link: '/features/octane' },
            { text: 'Broadcasting', link: '/features/broadcasting' },
        ],
    },
    {
        text: 'Troubleshooting',
        items: [
            { text: 'Common issues', link: '/troubleshooting' },
        ],
    },
]

const ruSidebar = [
    {
        text: 'Начало работы',
        items: [
            { text: 'Введение', link: '/ru/get-started/introduction' },
            { text: 'Установка', link: '/ru/get-started/installation' },
            { text: 'Структура проекта', link: '/ru/get-started/project-structure' },
        ],
    },
    {
        text: 'Руководство',
        items: [
            { text: 'Добавление страницы', link: '/ru/guide/add-a-page' },
        ],
    },
    {
        text: 'Разработка',
        items: [
            { text: 'DDEV', link: '/ru/development/ddev' },
            { text: 'Тестирование', link: '/ru/development/testing' },
            { text: 'Кастомизация', link: '/ru/development/customization' },
            { text: 'Деплой', link: '/ru/development/deployment' },
        ],
    },
    {
        text: 'Возможности',
        items: [
            { text: 'Аутентификация', link: '/ru/features/authentication' },
            { text: 'Двухфакторная аутентификация', link: '/ru/features/two-factor' },
            { text: 'Темы оформления', link: '/ru/features/theming' },
            { text: 'Макеты и навигация', link: '/ru/features/layouts' },
            { text: 'Сообщения и ошибки', link: '/ru/features/messaging' },
            { text: 'TypeScript и данные', link: '/ru/features/typescript' },
            { text: 'Пагинация', link: '/ru/features/pagination' },
            { text: 'Серверный рендеринг', link: '/ru/features/ssr' },
            { text: 'Laravel Octane', link: '/ru/features/octane' },
            { text: 'Broadcasting', link: '/ru/features/broadcasting' },
        ],
    },
    {
        text: 'Устранение неполадок',
        items: [
            { text: 'Типичные проблемы', link: '/ru/troubleshooting' },
        ],
    },
]

const ruSearch = {
    provider: 'local',
    options: {
        translations: {
            button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск',
            },
            modal: {
                displayDetails: 'Показать подробный список',
                resetButtonTitle: 'Сбросить поиск',
                backButtonTitle: 'Закрыть поиск',
                noResultsText: 'Ничего не найдено по запросу',
                footer: {
                    selectText: 'выбрать',
                    navigateText: 'перейти',
                    closeText: 'закрыть',
                },
            },
        },
    },
} as const

export default defineConfig({
    base,
    srcDir: './src',
    lastUpdated: true,
    title: 'Laravel + OpenVue',
    description: 'Documentation for the Laravel + OpenVue starter kit',
    appearance: true,
    markdown: {
        theme: {
            light: 'github-light',
            dark: 'tokyo-night',
        },
    },
    locales: {
        root: {
            label: '🇬🇧 English',
            lang: 'en',
            themeConfig: {
                nav: enNav,
                sidebar: enSidebar,
                footer: {
                    message: 'Released under the MIT License.',
                    copyright: 'Copyright © 2026 webtoucher',
                },
            },
        },
        ru: {
            label: '🇷🇺 Русский',
            lang: 'ru',
            link: '/ru/',
            title: 'Laravel + OpenVue',
            description: 'Документация стартового набора Laravel + OpenVue',
            themeConfig: {
                nav: ruNav,
                sidebar: ruSidebar,
                search: ruSearch,
                outline: {
                    // Locale themeConfig is merged shallowly, so the shared level must be spread in.
                    ...outline,
                    label: 'На этой странице',
                },
                docFooter: {
                    prev: 'Предыдущая страница',
                    next: 'Следующая страница',
                },
                lastUpdated: {
                    text: 'Обновлено',
                },
                langMenuLabel: 'Сменить язык',
                darkModeSwitchLabel: 'Оформление',
                lightModeSwitchTitle: 'Переключить на светлую тему',
                darkModeSwitchTitle: 'Переключить на тёмную тему',
                sidebarMenuLabel: 'Меню',
                returnToTopLabel: 'Наверх',
                footer: {
                    message: 'Распространяется по лицензии MIT.',
                    copyright: 'Copyright © 2026 webtoucher',
                },
            },
        },
    },
    themeConfig: {
        search: {
            provider: 'local',
        },
        outline,
        socialLinks: [
            { icon: 'github', link: 'https://github.com/webtoucher/laravel-openvue-starter-kit' },
        ],
    },
})
