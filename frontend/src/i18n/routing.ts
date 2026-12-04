import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
    locales: ['en', 'nl', 'fr', 'de'],
    defaultLocale: 'nl',
    // De taal staat niet in de URL: hij komt uit de cookie NEXT_LOCALE, anders uit de browser (Accept-Language)
    localePrefix: 'never'
})
