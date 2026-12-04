'use client'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/ui'
import { Link, usePathname } from '@/i18n/navigation'
import type { NavProject } from '@/lib/docs'

/**
 * De zijbalk: het project dat je bekijkt met zijn pagina's in volgorde (genummerd, het zijn stappen), daaronder de
 * andere projecten (een klik opent hun eerste pagina).
 */
export function DocsNav({
    projects,
    current,
    open,
    onClose
}: {
    projects: NavProject[]
    current: string
    open?: boolean
    onClose?: () => void
}) {
    const pathname = usePathname()
    const t = useTranslations('nav')
    const active = projects.find(project => project.slug === current)
    const others = projects.filter(project => project.slug !== current && project.pages.length > 0)

    return (
        <nav className='docs-nav' aria-label={t('label')} data-open={open ? '' : undefined}>
            {/* Enkel op gsm zichtbaar: de knop in de bovenbalk valt daar onder de open navigatie. */}
            <button type='button' className='docs-nav-close' aria-label={t('close')} onClick={onClose}>
                <Icon name='x' size={18} />
            </button>
            <Link href='/' className='docs-nav-brand'>
                <span className='docs-nav-mark'>D</span>
                <span>
                    <span className='docs-nav-name'>DafkeDD Docs</span>
                    <span className='docs-nav-sub'>{t('subtitle')}</span>
                </span>
            </Link>

            {active && (
                <div className='docs-nav-group'>
                    <div className='docs-nav-group-title'>{active.name}</div>
                    {active.pages.map((page, index) => {
                        const isActive = pathname === page.href || (index === 0 && pathname === `/${active.slug}`)
                        return (
                            <Link
                                key={page.href}
                                href={page.href}
                                className='docs-nav-link'
                                data-active={isActive ? '' : undefined}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                <span className='docs-nav-step'>{index + 1}</span>
                                {page.title}
                            </Link>
                        )
                    })}
                </div>
            )}

            {others.length > 0 && (
                <div className='docs-nav-group'>
                    <div className='docs-nav-group-title'>{t('projects')}</div>
                    {others.map(project => (
                        <Link key={project.slug} href={`/${project.slug}`} className='docs-nav-link'>
                            <Icon name={project.icon} size={15} />
                            {project.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    )
}
