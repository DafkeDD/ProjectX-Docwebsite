import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { use } from 'react'
import { LanguageSwitcher } from './language-switcher'
import styles from './page.module.css'

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = use(params)
    setRequestLocale(locale)
    const t = useTranslations('home')

    return (
        <main className={styles.main}>
            <h1 className={styles.title}>{t('title')}</h1>
            <p className={styles.intro}>{t('intro')}</p>
            <LanguageSwitcher label={t('language')} />
        </main>
    )
}
