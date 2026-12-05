import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { getHeadings, markdownToText, parseFrontmatter } from '@/components/ui/markdown-parser'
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
    /** De Markdown zonder frontmatter; de pagina toont die met <Markdown> van ProjectX UI. */
    body: string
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
    const { data, content } = parseFrontmatter(read.source)
    const headings = getHeadings(content).map(heading => ({ id: heading.id, text: heading.text, depth: heading.level }))
    return {
        project,
        slug: entry.slug,
        href: `/${projectSlug}/${entry.slug}`,
        title: data.title ?? entry.slug,
        description: data.description ?? '',
        body: content,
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
                    text: [page.description, markdownToText(page.body)].join(' ')
                }
            ]
        })
    )
}

/** Alle combinaties project + pagina, om elke pagina vooraf te bouwen. */
export const allPages = () =>
    PROJECTS.flatMap(project => pageDirs(project.slug).map(({ slug }) => ({ project: project.slug, slug })))
