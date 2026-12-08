'use client'
import { useLocale, useTranslations } from 'next-intl'
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Icon } from '@/components/ui'
import { usePathname, useRouter } from '@/i18n/navigation'

const LOCALES = [
    { code: 'nl', label: 'Nederlands', short: 'NL' },
    { code: 'fr', label: 'Français', short: 'FR' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'de', label: 'Deutsch', short: 'DE' }
] as const

/** Taalkiezer in de bovenbalk (zoals op de UI-website). next-intl onthoudt de keuze in de cookie NEXT_LOCALE. */
export function LocaleSwitcher() {
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()
    const t = useTranslations('shell')
    const current = LOCALES.find(item => item.code === locale)

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant='ghost'
                    size='sm'
                    aria-label={t('language')}
                    className='docs-locale'
                    icon={<Icon name='globe' size={15} />}
                    iconRight={<Icon name='chevronDown' size={13} />}
                    suppressHydrationWarning
                    data-testid='locale-switcher'
                >
                    {current?.short ?? locale.toUpperCase()}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent minWidth={180}>
                {LOCALES.map(item => (
                    <DropdownMenuItem
                        key={item.code}
                        data-testid={`locale-${item.code}`}
                        icon={item.code === locale ? <Icon name='check' size={14} /> : undefined}
                        onClick={() => item.code !== locale && router.replace(pathname, { locale: item.code })}
                    >
                        {item.label}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
