import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const sourceRoot = path.resolve('src')
const { default: config } = await import(pathToFileURL(path.resolve('.vitepress/config.mts')).href)
const locales = Object.keys(config.locales ?? {}).filter((value) => value !== 'root')

function collectSidebarLinks(sidebar) {
    if (Array.isArray(sidebar)) {
        return sidebar.flatMap(collectSidebarLinks)
    }

    if (sidebar && typeof sidebar === 'object') {
        return [
            ...(typeof sidebar.link === 'string' ? [sidebar.link] : []),
            ...collectSidebarLinks(sidebar.items ?? []),
        ]
    }

    return []
}

const sidebarLinks = new Map(
    Object.entries(config.locales ?? {}).map(([key, locale]) => [
        key,
        new Set(collectSidebarLinks(locale.themeConfig?.sidebar)),
    ]),
)

if (config.themeConfig?.sidebar) {
    const rootLinks = sidebarLinks.get('root') ?? new Set()

    for (const link of collectSidebarLinks(config.themeConfig.sidebar)) {
        rootLinks.add(link)
    }

    sidebarLinks.set('root', rootLinks)
}

function walk(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const fullPath = path.join(directory, entry.name)

        return entry.isDirectory() ? walk(fullPath) : [fullPath]
    })
}

function toSourcePath(url) {
    const relativeUrl = url.replace(/^\//, '')

    return [
        path.join(sourceRoot, `${relativeUrl}.md`),
        path.join(sourceRoot, relativeUrl, 'index.md'),
    ]
}

function headingLevels(content) {
    const levels = []
    let inFence = false

    for (const line of content.split('\n')) {
        if (line.trimStart().startsWith('```')) {
            inFence = !inFence
            continue
        }

        if (inFence) {
            continue
        }

        const match = /^(#{2,3})\s/.exec(line)

        if (match) {
            levels.push(match[1].length)
        }
    }

    return levels
}

const markdownFiles = walk(sourceRoot).filter((file) => file.endsWith('.md'))
const missingMirrors = []
const structureMismatches = []
const wrongLocaleLinks = []
const brokenLinks = []
const missingSidebar = []

for (const file of markdownFiles) {
    const relativePath = path.relative(sourceRoot, file)
    const content = fs.readFileSync(file, 'utf8')
    const locale = locales.find((value) => relativePath.startsWith(`${value}/`))
    const relativeUrl = `/${relativePath.replace(/\\/g, '/').replace(/\.md$/, '')}`

    if (path.basename(file) !== 'index.md' && !(sidebarLinks.get(locale ?? 'root')?.has(relativeUrl) ?? false)) {
        missingSidebar.push(relativePath)
    }

    if (!locale) {
        for (const value of locales) {
            const mirror = path.join(sourceRoot, value, relativePath)

            if (!fs.existsSync(mirror)) {
                missingMirrors.push(`${value}/${relativePath}`)
                continue
            }

            const sourceLevels = headingLevels(content).join(',')
            const mirrorLevels = headingLevels(fs.readFileSync(mirror, 'utf8')).join(',')

            if (sourceLevels !== mirrorLevels) {
                structureMismatches.push(`${relativePath}: expected [${sourceLevels}], got [${mirrorLevels}]`)
            }
        }
    }

    for (const match of content.matchAll(/\]\((\/[^)#\s]+)(?:#[^)]*)?\)/g)) {
        const url = match[1]

        if (/\.(png|jpe?g|gif|webp|svg|ico|pdf)$/i.test(url)) {
            if (!fs.existsSync(path.join(sourceRoot, 'public', url))) {
                brokenLinks.push(`${relativePath} -> ${url}`)
            }

            continue
        }

        if (locale && !url.startsWith(`/${locale}/`)) {
            wrongLocaleLinks.push(`${relativePath} -> ${url} (expected /${locale}/...)`)
            continue
        }

        if (!locale && locales.some((value) => url.startsWith(`/${value}/`))) {
            wrongLocaleLinks.push(`${relativePath} -> ${url} (locale link in the default locale)`)
            continue
        }

        if (!toSourcePath(url).some((candidate) => fs.existsSync(candidate))) {
            brokenLinks.push(`${relativePath} -> ${url}`)
        }
    }
}

if (missingMirrors.length || structureMismatches.length || wrongLocaleLinks.length || brokenLinks.length || missingSidebar.length) {
    if (missingMirrors.length) {
        console.error(`Missing locale mirrors:\n${missingMirrors.join('\n')}`)
    }

    if (structureMismatches.length) {
        console.error(`Heading structure mismatches:\n${structureMismatches.join('\n')}`)
    }

    if (wrongLocaleLinks.length) {
        console.error(`Wrong locale links:\n${wrongLocaleLinks.join('\n')}`)
    }

    if (brokenLinks.length) {
        console.error(`Broken internal links:\n${brokenLinks.join('\n')}`)
    }

    if (missingSidebar.length) {
        console.error(`Pages missing from the sidebar:\n${missingSidebar.join('\n')}`)
    }

    process.exit(1)
}

console.log(`Checked ${markdownFiles.length} Markdown pages: locales, heading structure, locale links, sidebar entries, and internal links are consistent.`)
