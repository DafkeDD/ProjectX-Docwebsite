import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { Marked, type Tokens } from 'marked'
import { PROJECTS, type Locale, type Project } from '../../content/projects'

/**
 * Leest de documentatie uit content/<project>/<NN-slug>/<taal>.md.
 * Bovenaan elk bestand staan titel en omschrijving:
 *
 *   ---
 *   title: Installeren
 *   description: Zo zet je de CLI op je pc.
 *   ---
 *
 * Bestaat een pagina niet in de gevraagde taal, dan tonen we de Nederlandse versie (met een melding).
 */
const CONTENT = path.join(process.cwd(), 'content')
const FALLBACK: Locale = 'nl'

export interface Heading {
    id: string
    text: string
    depth: number
}

export interface Page {
    project: Project
    slug: string
    href: string
    title: string
    description: string
    html: string
    headings: Heading[]
    /** true als de pagina (nog) niet in de gevraagde taal bestaat en we de Nederlandse tonen */
    fallback: boolean
}

export interface NavProject {
    slug: string
    name: string
    icon: Project['icon']
    pages: { slug: string; href: string; title: string }[]
}

export interface SearchEntry {
    href: string
    title: string
    project: string
    text: string
}

/** Een slug uit een kop: "Wat je krijgt" → "wat-je-krijgt". */
export const slugify = (text: string) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/<[^>]+>/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

/** De paginamappen van een project, in volgorde: [{ dir: '01-overzicht', slug: 'overzicht' }]. */
export function pageDirs(project: string) {
    const root = path.join(CONTENT, project)
    if (!existsSync(root)) return []
    return readdirSync(root, { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => entry.name)
        .sort()
        .map(dir => ({ dir, slug: dir.replace(/^\d+-/, '') }))
}

export const findProject = (slug: string) => PROJECTS.find(project => project.slug === slug)

/** Titel en omschrijving uit de kop van het bestand, en de rest (de Markdown). */
export function parseFrontmatter(source: string) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source)
    const data: Record<string, string> = {}
    if (match)
        for (const line of match[1].split(/\r?\n/)) {
            const [, key, value] = /^(\w+):\s*(.*)$/.exec(line) ?? []
            if (key) data[key] = value.replace(/^["']|["']$/g, '')
        }
    return { data, body: match ? source.slice(match[0].length) : source }
}

const escapeHtml = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Markdown naar HTML: koppen krijgen een id (voor de inhoudstafel), afbeeldingen een onderschrift. */
export function renderMarkdown(markdown: string) {
    const headings: Heading[] = []
    const used = new Map<string, number>()
    const marked = new Marked({
        gfm: true,
        renderer: {
            heading({ tokens, depth }: Tokens.Heading) {
                const html = this.parser.parseInline(tokens)
                const base = slugify(html) || 'sectie'
                const count = used.get(base) ?? 0
                used.set(base, count + 1)
                const id = count ? `${base}-${count}` : base
                if (depth === 2 || depth === 3) headings.push({ id, text: html.replace(/<[^>]+>/g, ''), depth })
                return `<h${depth} id="${id}"><a href="#${id}" class="docs-anchor">${html}</a></h${depth}>\n`
            },
            image({ href, title, text }: Tokens.Image) {
                const img = `<img src="${href}" alt="${text}" loading="lazy" />`
                return title ? `<figure class="docs-figure">${img}<figcaption>${title}</figcaption></figure>` : img
            },
            code({ text, lang }: Tokens.Code) {
                // DocsProse vervangt dit in de browser door de CodeBlock van ProjectX UI (kleuren + kopieerknop).
                // Tot dan dezelfde opmaak, zodat er niets verspringt.
                const language = escapeHtml((lang ?? '').split(/\s/)[0])
                return (
                    `<div class="lui-codeblock docs-codeblock" data-lang="${language}" data-code="${escapeHtml(text)}">` +
                    `<div class="lui-codeblock-bar"><span class="lui-codeblock-lang">${language}</span></div>` +
                    `<pre class="lui-codeblock-pre"><code>${escapeHtml(text)}</code></pre></div>\n`
                )
            },
            link({ href, title, tokens }: Tokens.Link) {
                const text = this.parser.parseInline(tokens)
                const external = /^https?:\/\//.test(href)
                return `<a href="${href}"${title ? ` title="${title}"` : ''}${external ? ' target="_blank" rel="noreferrer"' : ''}>${text}</a>`
            }
        }
    })
    const html = marked.parse(markdown, { async: false })
    return { html, headings }
}

function readPage(project: string, dir: string, locale: Locale) {
    for (const [candidate, fallback] of [
        [locale, false],
        [FALLBACK, locale !== FALLBACK]
    ] as const) {
        const file = path.join(CONTENT, project, dir, `${candidate}.md`)
        if (existsSync(file)) return { source: readFileSync(file, 'utf8'), fallback }
    }
    return null
}

/** Eén pagina; zonder slug de eerste pagina van het project. */
export function getPage(projectSlug: string, slug: string | undefined, locale: Locale): Page | null {
    const project = findProject(projectSlug)
    if (!project) return null
    const dirs = pageDirs(projectSlug)
    const entry = slug ? dirs.find(item => item.slug === slug) : dirs[0]
    if (!entry) return null
    const read = readPage(projectSlug, entry.dir, locale)
    if (!read) return null
    const { data, body } = parseFrontmatter(read.source)
    const { html, headings } = renderMarkdown(body)
    return {
        project,
        slug: entry.slug,
        href: `/${projectSlug}/${entry.slug}`,
        title: data.title ?? entry.slug,
        description: data.description ?? '',
        html,
        headings,
        fallback: read.fallback
    }
}

function navProject(project: Project, locale: Locale): NavProject {
    return {
        slug: project.slug,
        name: project.name,
        icon: project.icon,
        pages: pageDirs(project.slug).flatMap(({ dir, slug }) => {
            const read = readPage(project.slug, dir, locale)
            if (!read) return []
            const { data } = parseFrontmatter(read.source)
            return [{ slug, href: `/${project.slug}/${slug}`, title: data.title ?? slug }]
        })
    }
}

/** Het menu: elk project met zijn pagina's. */
export const navigation = (locale: Locale): NavProject[] => PROJECTS.map(project => navProject(project, locale))

/** De vorige en volgende pagina binnen het project. */
export function neighbours(projectSlug: string, slug: string, locale: Locale) {
    const project = findProject(projectSlug)
    if (!project) return { prev: null, next: null }
    const pages = navProject(project, locale).pages
    const index = pages.findIndex(page => page.slug === slug)
    return { prev: pages[index - 1] ?? null, next: pages[index + 1] ?? null }
}

/** Alles wat het zoekvenster (Ctrl+K) doorzoekt: titel, omschrijving en de volledige tekst van elke pagina. */
export function searchIndex(locale: Locale): SearchEntry[] {
    return PROJECTS.flatMap(project =>
        pageDirs(project.slug).flatMap(({ slug }) => {
            const page = getPage(project.slug, slug, locale)
            if (!page) return []
            return [
                {
                    href: page.href,
                    title: page.title,
                    project: project.name,
                    text: [page.description, page.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')].join(' ')
                }
            ]
        })
    )
}

/** Alle combinaties project + pagina, om elke pagina vooraf te bouwen. */
export const allPages = () =>
    PROJECTS.flatMap(project => pageDirs(project.slug).map(({ slug }) => ({ project: project.slug, slug })))
