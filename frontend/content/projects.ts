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
            nl: 'De documentatie van Pasport.',
            en: 'The documentation of Pasport.',
            fr: 'La documentation de Pasport.',
            de: 'Die Dokumentation von Pasport.'
        }
    }
]
