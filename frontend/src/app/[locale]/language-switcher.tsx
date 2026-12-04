'use client'

import { useLocale } from 'next-intl'
import { useTransition } from 'react'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import styles from './page.module.css'

const NAMES: Record<string, string> = { en: 'English', nl: 'Nederlands', fr: 'Français', de: 'Deutsch' }

/** Kiest de taal: next-intl bewaart de keuze in de cookie NEXT_LOCALE. */
export function LanguageSwitcher({ label }: { label: string }) {
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()
    const [pending, startTransition] = useTransition()

    return (
        <label className={styles.language}>
            {label}
            <select
                className={styles.select}
                value={locale}
                disabled={pending}
                onChange={event => startTransition(() => router.replace(pathname, { locale: event.target.value }))}
            >
                {routing.locales.map(code => (
                    <option key={code} value={code}>
                        {NAMES[code]}
                    </option>
                ))}
            </select>
        </label>
    )
}
