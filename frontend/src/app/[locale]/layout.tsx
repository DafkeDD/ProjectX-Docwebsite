import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ThemeProvider, ThemeScript, ToastProvider } from '@/components/ui'
import { routing } from '@/i18n/routing'
import '../globals.css'

export function generateStaticParams() {
    return routing.locales.map(locale => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'metadata' })
    return { title: { default: t('title'), template: `%s · ${t('title')}` }, description: t('description') }
}

export default async function RootLayout({
    children,
    params
}: {
    children: React.ReactNode
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    if (!hasLocale(routing.locales, locale)) notFound()
    setRequestLocale(locale)

    return (
        <html lang={locale} suppressHydrationWarning data-scroll-behavior='smooth'>
            <head>
                {/* Zet licht/donker en het kleurenpalet vóór de eerste weergave (geen flits). */}
                <ThemeScript />
                <link rel='preconnect' href='https://fonts.googleapis.com' />
                <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
                <link
                    href='https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400,500,600,700,800&family=Inter:wght@400,500,600,700&family=Plus+Jakarta+Sans:wght@400,500,600,700,800&family=Nunito:wght@400,500,600,700,800&family=Manrope:wght@400,500,600,700,800&family=JetBrains+Mono:wght@400,600&display=swap'
                    rel='stylesheet'
                />
            </head>
            <body>
                <NextIntlClientProvider>
                    <ThemeProvider>
                        <ToastProvider>{children}</ToastProvider>
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
