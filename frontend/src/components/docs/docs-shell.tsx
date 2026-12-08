'use client'
import * as React from 'react'
import { useTranslations } from 'next-intl'
import { Badge, Button, Icon, PalettePicker, ThemeToggle } from '@/components/ui'
import { Link, usePathname } from '@/i18n/navigation'
import type { NavProject, SearchEntry } from '@/lib/docs'
import { DocsNav } from './docs-nav'
import { DocsSearch } from './docs-search'
import { LocaleSwitcher } from './locale-switcher'

/** Het kader van elke docs-pagina: zijbalk links, bovenbalk met zoeken, kleur, taal en licht/donker. */
export function DocsShell({
    projects,
    current,
    search,
    version,
    children
}: {
    projects: NavProject[]
    current: string
    search: SearchEntry[]
    version: string
    children: React.ReactNode
}) {
    const [open, setOpen] = React.useState(false)
    const t = useTranslations('shell')
    const pathname = usePathname()
    const project = projects.find(item => item.slug === current)

    // Een andere pagina gekozen: de navigatie (op gsm een schuifpaneel) gaat dicht.
    const [shownFor, setShownFor] = React.useState(pathname)
    if (shownFor !== pathname) {
        setShownFor(pathname)
        setOpen(false)
    }

    // Escape sluit de open navigatie.
    React.useEffect(() => {
        if (!open) return
        const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
        document.addEventListener('keydown', close)
        return () => document.removeEventListener('keydown', close)
    }, [open])

    return (
        <div className='docs-shell'>
            <DocsNav projects={projects} current={current} open={open} onClose={() => setOpen(false)} />
            {/* Verduistering naast de open navigatie op gsm; een tik erop sluit ze. */}
            {open && (
                <div
                    className='docs-nav-scrim'
                    aria-hidden='true'
                    onClick={() => setOpen(false)}
                    data-testid='nav-scrim'
                />
            )}
            <div className='docs-main'>
                <header className='docs-topbar'>
                    <Button
                        variant='ghost'
                        size='sm'
                        className='docs-nav-toggle'
                        aria-label={t('openNav')}
                        aria-expanded={open}
                        icon={<Icon name='menu' />}
                        onClick={() => setOpen(value => !value)}
                        data-testid='nav-toggle'
                    />
                    <Link href={`/${current}`} className='docs-topbar-title' data-testid='topbar-title'>
                        {project?.name ?? t('docs')}
                    </Link>
                    <Badge tone='accent' size='sm' className='docs-topbar-version'>
                        v{version}
                    </Badge>
                    <span style={{ flex: 1 }} />
                    <DocsSearch entries={search} />
                    <PalettePicker size='sm' className='docs-palette' aria-label={t('palette')} data-testid='palette' />
                    <LocaleSwitcher />
                    <ThemeToggle size='sm' data-testid='theme-toggle' />
                </header>
                {children}
            </div>
        </div>
    )
}
