'use client'
import * as React from 'react'
import { useTranslations } from 'next-intl'
import { Collapsible, CollapsibleContent, CollapsibleTrigger, Icon } from '@/components/ui'
import { Link, usePathname } from '@/i18n/navigation'
import type { NavProject } from '@/lib/docs'

const STORAGE_KEY = 'docs-nav-open'

/** Welke projecten de bezoeker open heeft gezet; bewaard in de browser, zodat de keuze blijft na een klik. */
function readOpen(): string[] {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
        return Array.isArray(value) ? value.filter(item => typeof item === 'string') : []
    } catch {
        return []
    }
}

function writeOpen(open: string[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(open))
    } catch {
        // geen opslag beschikbaar (privévenster): dan onthouden we het gewoon niet
    }
}

/**
 * De zijbalk: elk project is een blok dat je open- en dichtklapt (Collapsible van ProjectX UI), met zijn pagina's
 * genummerd als stappen. Het project dat je bekijkt staat altijd open; welke andere je openzet, onthoudt de browser.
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
    const visible = projects.filter(project => project.pages.length > 0)
    const [expanded, setExpanded] = React.useState<string[]>(current ? [current] : [])

    // Na het laden: de eerder opengezette projecten erbij (localStorage bestaat pas in de browser).
    React.useEffect(() => {
        setExpanded(value => [...new Set([...value, ...readOpen()])])
    }, [])

    // Naar een ander project genavigeerd: dat project gaat open.
    const [shownFor, setShownFor] = React.useState(current)
    if (shownFor !== current) {
        setShownFor(current)
        if (current && !expanded.includes(current)) setExpanded([...expanded, current])
    }

    const toggle = (slug: string, isOpen: boolean) => {
        const next = isOpen ? [...new Set([...expanded, slug])] : expanded.filter(item => item !== slug)
        setExpanded(next)
        writeOpen(next)
    }

    return (
        <nav className='docs-nav' aria-label={t('label')} data-open={open ? '' : undefined}>
            {/* Enkel op gsm zichtbaar: de knop in de bovenbalk valt daar onder de open navigatie. */}
            <button
                type='button'
                className='docs-nav-close'
                aria-label={t('close')}
                onClick={onClose}
                data-testid='nav-close'
            >
                <Icon name='x' size={18} />
            </button>
            <Link href='/' className='docs-nav-brand' data-testid='nav-brand'>
                <span className='docs-nav-mark'>D</span>
                <span>
                    <span className='docs-nav-name'>DafkeDD Docs</span>
                    <span className='docs-nav-sub'>{t('subtitle')}</span>
                </span>
            </Link>

            <div className='docs-nav-group'>
                <div className='docs-nav-group-title'>{t('projects')}</div>
                {visible.map(project => (
                    <Collapsible
                        key={project.slug}
                        className='docs-nav-project'
                        open={expanded.includes(project.slug)}
                        onOpenChange={isOpen => toggle(project.slug, isOpen)}
                    >
                        <CollapsibleTrigger
                            chevron
                            className='docs-nav-project-trigger'
                            data-current={project.slug === current ? '' : undefined}
                        >
                            <Icon name={project.icon} size={15} />
                            <span className='docs-nav-project-name'>{project.name}</span>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <div className='docs-nav-pages'>
                                {project.pages.map((page, index) => {
                                    const isActive =
                                        pathname === page.href || (index === 0 && pathname === `/${project.slug}`)
                                    return (
                                        <Link
                                            key={page.href}
                                            href={page.href}
                                            className='docs-nav-link'
                                            data-testid='nav-page'
                                            data-active={isActive ? '' : undefined}
                                            aria-current={isActive ? 'page' : undefined}
                                        >
                                            <span className='docs-nav-step'>{index + 1}</span>
                                            {page.title}
                                        </Link>
                                    )
                                })}
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                ))}
            </div>
        </nav>
    )
}
