import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

// Bepaalt de taal van elk verzoek (cookie NEXT_LOCALE, anders Accept-Language). Next 16 noemt dit bestand proxy.ts.
export default createMiddleware(routing)

export const config = {
    matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
}
