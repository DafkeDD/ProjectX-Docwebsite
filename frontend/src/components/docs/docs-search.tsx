'use client'
import * as React from 'react'
import { useTranslations } from 'next-intl'
import {
    CommandDialog,
    CommandEmpty,
    CommandFooter,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandTrigger,
    Icon,
    Kbd
} from '@/components/ui'
import { useRouter } from '@/i18n/navigation'
import type { SearchEntry } from '@/lib/docs'

/**
 * Zoekvenster: Ctrl+K (Windows/Linux) of ⌘K (Mac) opent het midden op het scherm. Zoekt in de titel, de omschrijving
 * en de tekst van elke pagina van elk project. Staat hij twee keer op een pagina: shortcut={false} op de tweede.
 */
export function DocsSearch({
    entries,
    shortcut = true,
    className
}: {
    entries: SearchEntry[]
    shortcut?: boolean
    className?: string
}) {
    const [open, setOpen] = React.useState(false)
    const router = useRouter()
    const t = useTranslations('search')

    const groups = entries.reduce<Record<string, SearchEntry[]>>((all, entry) => {
        ;(all[entry.project] ??= []).push(entry)
        return all
    }, {})

    const go = (href: string) => {
        setOpen(false)
        router.push(href)
    }

    return (
        <>
            <CommandTrigger
                className={className ?? 'docs-search'}
                placeholder={t('placeholder')}
                aria-label={t('placeholder')}
                onClick={() => setOpen(true)}
                data-testid='search-open'
            />
            <CommandDialog open={open} onOpenChange={setOpen} shortcut={shortcut} aria-label={t('title')}>
                <CommandInput placeholder={t('placeholder')} data-testid='search-input' />
                <CommandList>
                    <CommandEmpty>{t('empty')}</CommandEmpty>
                    {Object.entries(groups).map(([project, items]) => (
                        <CommandGroup key={project} heading={project}>
                            {items.map(entry => (
                                <CommandItem
                                    key={entry.href}
                                    value={`${entry.title} ${entry.project} ${entry.text}`}
                                    icon={<Icon name='file' />}
                                    onSelect={() => go(entry.href)}
                                    data-testid='search-result'
                                >
                                    {entry.title}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    ))}
                </CommandList>
                <CommandFooter>
                    <span>
                        <Kbd keys={['↑', '↓']} /> {t('navigate')}
                    </span>
                    <span>
                        <Kbd keys={['enter']} /> {t('choose')}
                    </span>
                    <span>
                        <Kbd keys={['Esc']} /> {t('close')}
                    </span>
                </CommandFooter>
            </CommandDialog>
        </>
    )
}
