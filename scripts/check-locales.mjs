import fs from 'node:fs'
import path from 'node:path'

const sourceRoot = path.resolve('src')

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

const markdownFiles = walk(sourceRoot).filter((file) => file.endsWith('.md'))
const missingMirrors = []
const brokenLinks = []

for (const file of markdownFiles) {
    const relativePath = path.relative(sourceRoot, file)

    if (!relativePath.startsWith('ru/') && !relativePath.startsWith('zh/')) {
        for (const locale of ['ru', 'zh']) {
            const mirror = path.join(sourceRoot, locale, relativePath)

            if (!fs.existsSync(mirror)) {
                missingMirrors.push(`${locale}/${relativePath}`)
            }
        }
    }

    const content = fs.readFileSync(file, 'utf8')

    for (const match of content.matchAll(/\]\((\/[^)#\s]+)(?:#[^)]*)?\)/g)) {
        if (!toSourcePath(match[1]).some((candidate) => fs.existsSync(candidate))) {
            brokenLinks.push(`${path.relative(sourceRoot, file)} -> ${match[1]}`)
        }
    }
}

if (missingMirrors.length || brokenLinks.length) {
    if (missingMirrors.length) {
        console.error(`Missing locale mirrors:\n${missingMirrors.join('\n')}`)
    }

    if (brokenLinks.length) {
        console.error(`Broken internal links:\n${brokenLinks.join('\n')}`)
    }

    process.exit(1)
}

console.log(`Checked ${markdownFiles.length} Markdown pages: locales and internal links are consistent.`)
