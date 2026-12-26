import type { IconName } from '@/components/ui'

/**
 * De projecten (categorieën) van docs.dafkedd.be, in deze volgorde in het menu en op de startpagina.
 * Elk project heeft een map content/<slug>/ met één map per pagina: 01-overzicht/nl.md, 01-overzicht/en.md, ...
 * Het nummer bepaalt de volgorde en valt weg uit de URL: /projectx-cli/overzicht.
 */
export type Locale = 'en' | 'nl' | 'fr' | 'de'

export interface Project {
    slug: string
    name: string
    icon: IconName
    repo?: string
    description: Record<Locale, string>
}

export const PROJECTS: Project[] = [
    {
        slug: 'projectx-cli',
        name: 'ProjectX CLI',
        icon: 'terminal',
        repo: 'https://github.com/DafkeDD/ProjectX-CLI',
        description: {
            nl: 'Start een nieuw project met één commando: frontend, talen, Prettier, Playwright en ProjectX UI.',
            en: 'Start a new project with one command: frontend, languages, Prettier, Playwright and ProjectX UI.',
            fr: 'Démarrez un nouveau projet en une commande : frontend, langues, Prettier, Playwright et ProjectX UI.',
            de: 'Starte ein neues Projekt mit einem Befehl: Frontend, Sprachen, Prettier, Playwright und ProjectX UI.'
        }
    },
    {
        slug: 'pasport',
        name: 'Pasport',
        icon: 'idcard',
        description: {
            nl: 'Eén veilige aanmelding voor alle ProjectX-apps: registreren met je eID, aanmelden met 2FA of eID + PIN.',
            en: 'One secure sign-in for every ProjectX app: register with your eID, sign in with 2FA or eID + PIN.',
            fr: 'Une connexion sécurisée pour toutes les apps ProjectX : inscription avec votre eID, connexion avec 2FA ou eID + PIN.',
            de: 'Eine sichere Anmeldung für alle ProjectX-Apps: Registrierung mit der eID, Anmeldung mit 2FA oder eID + PIN.'
        }
    },
    {
        slug: 'kidicare',
        name: 'KidiCare',
        icon: 'smile',
        description: {
            nl: 'De app voor kinderopvang: kinderen, aanwezigheid, berichten en facturen, met een eigen app voor ouders.',
            en: 'The app for childcare: children, attendance, messages and invoices, with a separate app for parents.',
            fr: 'L’app pour la garde d’enfants : enfants, présences, messages et factures, avec une app pour les parents.',
            de: 'Die App für die Kinderbetreuung: Kinder, Anwesenheit, Nachrichten und Rechnungen, mit einer eigenen App für Eltern.'
        }
    }
]
