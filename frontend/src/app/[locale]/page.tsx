import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Badge, Card, Icon } from '@/components/ui'
import { DocsShell } from '@/components/docs/docs-shell'
import { Link } from '@/i18n/navigation'
import { navigation, searchIndex } from '@/lib/docs'
import { VERSION } from '@/lib/version'
import { PROJECTS, type Locale } from '../../../content/projects'

/** Startpagina: korte uitleg en een kaart per project. */
export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
    const { locale } = await params
    setRequestLocale(locale)
    const t = await getTranslations('home')
    const nav = navigation(locale)

    return (
        <DocsShell projects={nav} current='' search={searchIndex(locale)} version={VERSION}>
            <section className='docs-hero'>
                <div className='docs-hero-inner'>
                    <h1>{t('title')}</h1>
                    <p>{t('intro')}</p>
                </div>
            </section>
            <main className='docs-body docs-home-body'>
                <h2 className='docs-section-title'>{t('projects')}</h2>
                <div className='docs-feature-grid' style={{ marginTop: 18 }}>
                    {PROJECTS.map(project => {
                        const pages = nav.find(item => item.slug === project.slug)?.pages ?? []
                        const card = (
                            <Card interactive={pages.length > 0}>
                                <div className='docs-project-head'>
                                    <span className='docs-project-icon'>
                                        <Icon name={project.icon} size={18} />
                                    </span>
                                    <span className='docs-project-name'>{project.name}</span>
                                    {pages.length === 0 ? (
                                        <Badge size='sm'>{t('soon')}</Badge>
                                    ) : (
                                        <Badge size='sm' tone='accent'>
                                            {t('pages', { count: pages.length })}
                                        </Badge>
                                    )}
                                </div>
                                <p className='docs-project-desc'>{project.description[locale]}</p>
                            </Card>
                        )
                        return pages.length > 0 ? (
                            <Link
                                key={project.slug}
                                href={`/${project.slug}`}
                                className='docs-project-card'
                                data-testid={`home-project-${project.slug}`}
                            >
                                {card}
                            </Link>
                        ) : (
                            <div key={project.slug} className='docs-project-card' data-soon=''>
                                {card}
                            </div>
                        )
                    })}
                </div>
            </main>
        </DocsShell>
    )
}
