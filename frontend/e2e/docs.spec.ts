import { expect, test, type Page } from '@playwright/test'
import en from '../messages/en.json'
import nl from '../messages/nl.json'
import fr from '../messages/fr.json'
import de from '../messages/de.json'

const MESSAGES = { en, nl, fr, de }
const LOCALES = Object.keys(MESSAGES) as (keyof typeof MESSAGES)[]
const BASE = 'http://localhost:3100'

/** Houdt fouten in de console en ongevangen fouten van de pagina bij. */
function watchErrors(page: Page) {
    const errors: string[] = []
    page.on('console', message => {
        if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', error => errors.push(error.message))
    return errors
}

/** Niets mag breder zijn dan het scherm (geen horizontale scrollbalk). */
async function expectNoOverflow(page: Page) {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, 'de pagina is breder dan het scherm').toBeLessThanOrEqual(0)
}

for (const locale of LOCALES) {
    test.describe(`in het ${locale.toUpperCase()}`, () => {
        test.beforeEach(async ({ context }) => {
            // next-intl onthoudt de taal in de cookie NEXT_LOCALE
            await context.addCookies([{ name: 'NEXT_LOCALE', value: locale, url: BASE }])
        })

        test('startpagina', async ({ page }, testInfo) => {
            const errors = watchErrors(page)
            await page.goto('/')
            await expect(page.locator('html')).toHaveAttribute('lang', locale)
            await expect(page.getByRole('heading', { level: 1 })).toHaveText(MESSAGES[locale].home.title)
            await expect(page.locator('.docs-project-name', { hasText: 'ProjectX CLI' })).toBeVisible()
            await expectNoOverflow(page)
            expect(errors, 'fouten in de console').toEqual([])
            await page.screenshot({
                path: `e2e/screenshots/${testInfo.project.name}-${locale}-home.png`,
                fullPage: true
            })
            await expect(page).toHaveScreenshot(`home-${locale}.png`, { fullPage: true })
        })

        test('installatiepagina van de CLI', async ({ page }, testInfo) => {
            const errors = watchErrors(page)
            await page.goto('/projectx-cli')
            await expect(page.getByText('npx --allow-git=all github:DafkeDD/ProjectX-CLI')).toBeVisible()
            await expect(page.locator('.docs-prose img').first()).toBeVisible()
            await expectNoOverflow(page)
            expect(errors, 'fouten in de console').toEqual([])
            await page.screenshot({
                path: `e2e/screenshots/${testInfo.project.name}-${locale}-cli.png`,
                fullPage: true
            })
            await expect(page).toHaveScreenshot(`cli-${locale}.png`, { fullPage: true })
        })
    })
}

/** Een element op het scherm (Next houdt de vorige pagina soms verborgen in de pagina). */
const shown = (page: Page, id: string) => page.getByTestId(id).filter({ visible: true })

/** Zet de taal vast op Nederlands voor de tests hieronder. */
async function dutch(page: Page) {
    await page.context().addCookies([{ name: 'NEXT_LOCALE', value: 'nl', url: BASE }])
    await page.goto('/')
    await page.waitForLoadState('networkidle')
}

test('Ctrl+K zoekt ook in de tekst van een pagina', async ({ page, isMobile }) => {
    test.skip(isMobile, 'geen toetsenbord op gsm')
    await dutch(page)
    await page.keyboard.press('Control+k')
    const input = page.getByTestId('search-input')
    await expect(input).toHaveAttribute('placeholder', nl.search.placeholder)
    await input.fill('localhost')
    await expect(page.getByTestId('search-result').filter({ hasText: /^Installeren$/ })).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/projectx-cli\/installeren$/)
})

test('de taalkeuze wisselt de taal en onthoudt ze', async ({ page }) => {
    await dutch(page)
    await page.getByTestId('locale-switcher').click()
    await page.getByTestId('locale-de').click()
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(de.home.projects)
    await page.reload()
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(de.home.projects)
})

test('een onbekend project toont de 404-pagina', async ({ page }) => {
    await page.goto('/bestaat-niet')
    await expect(page.getByText('404')).toBeVisible()
})

test('de kopieerknop kopieert het commando', async ({ page, context, isMobile }) => {
    test.skip(isMobile, 'klembord enkel getest op computer')
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await dutch(page)
    await page.goto('/projectx-cli')
    const block = page.locator('.lui-codeblock').first()
    await block.getByRole('button', { name: nl.page.copy }).click()
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    expect(copied).toBe('npx --allow-git=all github:DafkeDD/ProjectX-CLI')
})

test('een project in de zijbalk klapt open en dicht', async ({ page, isMobile }) => {
    test.skip(isMobile, 'op gsm zit de zijbalk achter de menuknop')
    await dutch(page)
    await page.goto('/projectx-cli')
    const trigger = page.locator('.docs-nav').getByRole('button', { name: 'ProjectX CLI' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await trigger.click()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await trigger.click()
    await expect(page.locator('.docs-nav [data-testid="nav-page"][href="/projectx-cli/installeren"]')).toBeVisible()
})

test('codeblokken blijven gevuld na heen en weer klikken', async ({ page, isMobile }) => {
    test.skip(isMobile, 'op gsm zit de zijbalk achter de menuknop')
    await dutch(page)
    await page.goto('/projectx-cli/backend')
    const nav = page.locator('.docs-nav:visible')
    await nav.locator('[data-testid="nav-page"][href="/projectx-cli/installeren"]').click()
    await expect(page).toHaveURL(/installeren$/)
    await nav.locator('[data-testid="nav-page"][href="/projectx-cli/backend"]').click()
    await expect(page).toHaveURL(/backend$/)
    await expect(page.locator('.lui-codeblock:visible').first()).toContainText('cd backend')
})

test('de zoekknop bovenaan opent het zoeken, ook op gsm; een resultaat opent de pagina', async ({ page }) => {
    await dutch(page)
    await page.getByTestId('search-open').filter({ visible: true }).click()
    await page.getByTestId('search-input').fill('check:api')
    const result = page.getByTestId('search-result').filter({ hasText: 'Backend' })
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/projectx-cli\/backend$/)
    await expect(page.getByTestId('search-input')).toBeHidden()
})

test('een project op de startpagina opent zijn eerste pagina; vorige en volgende bladeren', async ({ page }) => {
    await dutch(page)
    await page.getByTestId('home-project-projectx-cli').click()
    await expect(page).toHaveURL(/\/projectx-cli$/)
    await expect(page.getByTestId('docs-prev')).toHaveCount(0)
    const next = page.getByTestId('docs-next')
    const href = await next.getAttribute('href')
    await next.click()
    await expect(page).toHaveURL(new RegExp(`${href}$`))
    await page.getByTestId('docs-prev').click()
    await expect(page).toHaveURL(/\/projectx-cli\/installeren$/)
})

test('de inhoudstafel springt naar een titel', async ({ page, isMobile }) => {
    test.skip(isMobile, 'de inhoudstafel staat enkel op een groot scherm')
    await dutch(page)
    await page.goto('/projectx-cli/backend')
    const link = page.getByTestId('docs-toc-link').filter({ hasText: 'Testen' })
    await link.click()
    await expect(page).toHaveURL(/#testen$/)
    await expect(page.locator('#testen')).toBeInViewport()
})

test('de bovenbalk: de projectnaam, licht/donker en het kleurthema', async ({ page }) => {
    await dutch(page)
    await page.goto('/projectx-cli/backend')
    await shown(page, 'topbar-title').click()
    await expect(page).toHaveURL(/\/projectx-cli$/)

    const html = page.locator('html')
    const before = await html.getAttribute('data-theme')
    await shown(page, 'theme-toggle').click()
    await expect(html).not.toHaveAttribute('data-theme', before ?? '')
    await page.reload()
    await expect(html).not.toHaveAttribute('data-theme', before ?? '')
    await shown(page, 'theme-toggle').click()
    await expect(html).toHaveAttribute('data-theme', before ?? '')

    const palette = page.getByTestId('palette').filter({ visible: true })
    test.skip(!(await palette.isVisible()), 'het kleurthema staat niet in de bovenbalk op dit scherm')
    const swatch = palette.locator('[data-palette]:not([data-active])').first()
    const choice = await swatch.getAttribute('data-palette')
    await swatch.click()
    await expect(html).toHaveAttribute('data-palette', choice ?? '')
    await expect(palette.locator(`[data-palette="${choice}"]`)).toHaveAttribute('aria-checked', 'true')
})

test('op gsm: het menu opent en sluit met de knop, het kruisje en een tik ernaast; het merk gaat naar de start', async ({
    page,
    isMobile
}) => {
    test.skip(!isMobile, 'op een groot scherm staat de zijbalk altijd open')
    await dutch(page)
    await page.goto('/projectx-cli')
    const nav = page.locator('.docs-nav')
    await page.getByTestId('nav-toggle').click()
    await expect(nav).toHaveAttribute('data-open', '')
    await page.getByTestId('nav-close').click()
    await expect(nav).not.toHaveAttribute('data-open', '')

    await page.getByTestId('nav-toggle').click()
    await expect(page.getByTestId('nav-scrim')).toBeAttached()
    const size = page.viewportSize()!
    await page.mouse.click(size.width - 8, size.height / 2)
    await expect(nav).not.toHaveAttribute('data-open', '')
    await expect(page.getByTestId('nav-scrim')).toHaveCount(0)

    await page.getByTestId('nav-toggle').click()
    await page.getByTestId('nav-brand').click()
    await expect(page).toHaveURL(new RegExp(`^${BASE}/?$`))
})

test('op een groot scherm: het merk in de zijbalk gaat naar de start', async ({ page, isMobile }) => {
    test.skip(isMobile, 'op gsm getest via het menu')
    await dutch(page)
    await page.goto('/projectx-cli/backend')
    await page.getByTestId('nav-brand').click()
    await expect(page).toHaveURL(new RegExp(`^${BASE}/?$`))
})
