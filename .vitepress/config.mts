import { defineConfig } from 'vitepress'

const base = '/laravel-openvue-starter-kit-docs/'

type Locale = 'en' | 'ru' | 'zh'

const paths = {
    introduction: 'get-started/introduction',
    installation: 'get-started/installation',
    ddev: 'development/ddev',
    ai: 'development/ai',
    authentication: 'features/authentication',
    twoFactor: 'features/two-factor',
    theming: 'features/theming',
    layouts: 'features/layouts',
    messaging: 'features/messaging',
    typescript: 'features/typescript',
    ssr: 'features/ssr',
    usePaginatedData: 'features/composables/usePaginatedData',
    usePaginatedDataTable: 'features/composables/usePaginatedDataTable',
} as const

type PageKey = keyof typeof paths

const titles = {
    introduction: { en: 'Introduction', ru: 'Введение', zh: '简介' },
    installation: { en: 'Installation', ru: 'Установка', zh: '安装' },
    ddev: { en: 'Development with DDEV', ru: 'Разработка в DDEV', zh: '使用 DDEV 开发' },
    ai: { en: 'AI tooling', ru: 'AI-инструменты', zh: 'AI 工具' },
    authentication: { en: 'Authentication', ru: 'Аутентификация', zh: '身份验证' },
    twoFactor: { en: 'Two-factor authentication', ru: 'Двухфакторная аутентификация', zh: '双因素认证' },
    theming: { en: 'Theming', ru: 'Темы оформления', zh: '主题' },
    layouts: { en: 'Layouts & navigation', ru: 'Макеты и навигация', zh: '布局与导航' },
    messaging: { en: 'Messaging & errors', ru: 'Сообщения и ошибки', zh: '消息与错误' },
    typescript: { en: 'TypeScript & data', ru: 'TypeScript и данные', zh: 'TypeScript 与数据' },
    ssr: { en: 'Server-side rendering', ru: 'Серверный рендеринг', zh: '服务端渲染' },
    usePaginatedData: { en: 'usePaginatedData', ru: 'usePaginatedData', zh: 'usePaginatedData' },
    usePaginatedDataTable: { en: 'usePaginatedDataTable', ru: 'usePaginatedDataTable', zh: 'usePaginatedDataTable' },
} as const

const sections = {
    en: {
        getStarted: 'Get Started',
        development: 'Development',
        features: 'Features',
        composables: 'Composables',
        guide: 'Guide',
        laravel: 'Laravel Docs',
        openvue: 'OpenVue Docs',
        prev: 'Previous page',
        next: 'Next page',
        outline: 'On this page',
        lastUpdated: 'Last updated',
        footerMessage: 'Released under the MIT License.',
    },
    ru: {
        getStarted: 'Начало работы',
        development: 'Разработка',
        features: 'Возможности',
        composables: 'Композаблы',
        guide: 'Руководство',
        laravel: 'Документация Laravel',
        openvue: 'Документация OpenVue',
        prev: 'Предыдущая страница',
        next: 'Следующая страница',
        outline: 'На этой странице',
        lastUpdated: 'Обновлено',
        footerMessage: 'Распространяется по лицензии MIT.',
    },
    zh: {
        getStarted: '开始使用',
        development: '开发',
        features: '功能',
        composables: '组合式函数',
        guide: '指南',
        laravel: 'Laravel 文档',
        openvue: 'OpenVue 文档',
        prev: '上一页',
        next: '下一页',
        outline: '本页内容',
        lastUpdated: '最后更新',
        footerMessage: '基于 MIT 许可证发布。',
    },
} as const

function pageLink(locale: Locale, key: PageKey): string {
    const prefix = locale === 'en' ? '' : `/${locale}`

    return `${prefix}/${paths[key]}`
}

function nav(locale: Locale) {
    return [
        { text: sections[locale].guide, link: pageLink(locale, 'introduction') },
        { text: sections[locale].features, link: pageLink(locale, 'authentication') },
        { text: sections[locale].laravel, link: 'https://laravel.com/docs/master' },
        { text: sections[locale].openvue, link: 'https://openvue.dev/' },
    ]
}

function sidebar(locale: Locale) {
    return [
        {
            text: sections[locale].getStarted,
            items: [
                { text: titles.introduction[locale], link: pageLink(locale, 'introduction') },
                { text: titles.installation[locale], link: pageLink(locale, 'installation') },
            ],
        },
        {
            text: sections[locale].development,
            items: [
                { text: titles.ddev[locale], link: pageLink(locale, 'ddev') },
                { text: titles.ai[locale], link: pageLink(locale, 'ai') },
            ],
        },
        {
            text: sections[locale].features,
            items: [
                { text: titles.authentication[locale], link: pageLink(locale, 'authentication') },
                { text: titles.twoFactor[locale], link: pageLink(locale, 'twoFactor') },
                { text: titles.theming[locale], link: pageLink(locale, 'theming') },
                { text: titles.layouts[locale], link: pageLink(locale, 'layouts') },
                { text: titles.messaging[locale], link: pageLink(locale, 'messaging') },
                { text: titles.typescript[locale], link: pageLink(locale, 'typescript') },
                { text: titles.ssr[locale], link: pageLink(locale, 'ssr') },
                {
                    text: sections[locale].composables,
                    collapsed: false,
                    items: [
                        { text: titles.usePaginatedData[locale], link: pageLink(locale, 'usePaginatedData') },
                        { text: titles.usePaginatedDataTable[locale], link: pageLink(locale, 'usePaginatedDataTable') },
                    ],
                },
            ],
        },
    ]
}

function themeConfig(locale: Locale) {
    return {
        nav: nav(locale),
        sidebar: sidebar(locale),
        outline: {
            level: [2, 3],
            label: sections[locale].outline,
        },
        docFooter: {
            prev: sections[locale].prev,
            next: sections[locale].next,
        },
        lastUpdated: {
            text: sections[locale].lastUpdated,
        },
        footer: {
            message: sections[locale].footerMessage,
            copyright: 'Copyright © 2026 webtoucher',
        },
    }
}

export default defineConfig({
    base,
    srcDir: './src',
    title: 'Laravel + OpenVue',
    description: 'Documentation for the Laravel + OpenVue starter kit',
    appearance: true,
    markdown: {
        lineNumbers: true,
        theme: {
            light: 'github-light',
            dark: 'tokyo-night',
        },
    },
    locales: {
        root: {
            label: '🇬🇧 English',
            lang: 'en',
            themeConfig: themeConfig('en'),
        },
        ru: {
            label: '🇷🇺 Русский',
            lang: 'ru',
            link: '/ru/',
            themeConfig: themeConfig('ru'),
        },
        zh: {
            label: '🇨🇳 中文',
            lang: 'zh',
            link: '/zh/',
            themeConfig: themeConfig('zh'),
        },
    },
    themeConfig: {
        socialLinks: [
            { icon: 'github', link: 'https://github.com/webtoucher/laravel-openvue-starter-kit' },
        ],
        search: {
            provider: 'local',
        },
    },
})
