import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Alert, Icon, Markdown } from '@/components/ui'
import { DocsShell } from '@/components/docs/docs-shell'
import { Link } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { allPages, getPage, navigation, neighbours, searchIndex } from '@/lib/docs'
import { VERSION } from '@/lib/version'
import type { Locale } from '../../../../../content/projects'

type Params = Promise<{ locale: Locale; project: string; slug?: string[] }>

/** Elke pagina van elk project in elke taal wordt vooraf gebouwd; /projectx-cli toont de eerste pagina. */
export function generateStaticParams() {
    return routing.locales.flatMap(locale => [
        ...allPages().map(({ project, slug }) => ({ locale, project, slug: [slug] })),
        ...[...new Set(allPages().map(({ project }) => project))].map(project => ({ locale, project, slug: [] }))
    ])
}

/**
 * Elke bestaande pagina wordt vooraf volledig gebouwd (generateStaticParams). Een onbekende URL heeft dus geen
 * statische schil nodig: die mag gewoon wachten tot de server antwoordt (meestal een 404).
 */
export const instant = false

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { locale, project, slug } = await params
    const page = getPage(project, slug?.[0], locale)
    if (!page) return {}
    return { title: `${page.title} · ${page.project.name}`, description: page.description }
}

export default async function DocPage({ params }: { params: Params }) {
    const { locale, project, slug } = await params
    setRequestLocale(locale)
    if (slug && slug.length > 1) notFound()
    const page = getPage(project, slug?.[0], locale)
    if (!page) notFound()
    const t = await getTranslations('page')
    const { prev, next } = neighbours(project, page.slug, locale)

    return (
        <DocsShell projects={navigation(locale)} current={project} search={searchIndex(locale)} version={VERSION}>
            <div className='docs-page'>
                <main className='docs-body'>
                    <div className='docs-crumb'>{page.project.name}</div>
                    <h1 className='docs-title'>{page.title}</h1>
                    {page.description && <p className='docs-lead'>{page.description}</p>}
                    {page.fallback && (
                        <Alert tone='amber' className='docs-fallback'>
                            {t('fallback')}
                        </Alert>
                    )}
                    <Markdown
                        source={page.body}
                        className='docs-prose'
                        copyLabel={t('copy')}
                        copiedLabel={t('copied')}
                    />
                    {(prev || next) && (
                        <nav className='docs-pager' aria-label={t('pager')}>
                            {prev && (
                                <Link href={prev.href} data-testid='docs-prev'>
                                    <span className='docs-pager-label'>
                                        <Icon name='arrowLeft' size={12} /> {t('prev')}
                                    </span>
                                    <span className='docs-pager-title'>{prev.title}</span>
                                </Link>
                            )}
                            {next && (
                                <Link href={next.href} className='docs-pager-next' data-testid='docs-next'>
                                    <span className='docs-pager-label'>
                                        {t('next')} <Icon name='arrowRight' size={12} />
                                    </span>
                                    <span className='docs-pager-title'>{next.title}</span>
                                </Link>
                            )}
                        </nav>
                    )}
                </main>
                {page.headings.length > 1 && (
                    <aside className='docs-toc' aria-label={t('toc')}>
                        <div className='docs-toc-title'>{t('toc')}</div>
                        {page.headings.map(heading => (
                            <a
                                key={heading.id}
                                href={`#${heading.id}`}
                                data-testid='docs-toc-link'
                                style={heading.depth === 3 ? { paddingLeft: 12 } : undefined}
                            >
                                {heading.text}
                            </a>
                        ))}
                    </aside>
                )}
            </div>
        </DocsShell>
    )
}
