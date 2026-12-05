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
    const input = page.getByRole('dialog').getByPlaceholder(nl.search.placeholder)
    await input.fill('localhost')
    await expect(page.getByRole('option', { name: 'Installeren' })).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/projectx-cli\/installeren$/)
})

test('de taalkeuze wisselt de taal en onthoudt ze', async ({ page }) => {
    await dutch(page)
    await page.getByRole('button', { name: nl.shell.language }).click()
    await page.getByRole('menuitem', { name: 'Deutsch' }).click()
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
    const block = page.locator('.docs-codeblock').first()
    await block.getByRole('button', { name: 'Code kopiëren' }).click()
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
    await expect(page.locator('.docs-nav').getByRole('link', { name: /Installeren/ })).toBeVisible()
})

test('codeblokken blijven gevuld na heen en weer klikken', async ({ page, isMobile }) => {
    test.skip(isMobile, 'op gsm zit de zijbalk achter de menuknop')
    await dutch(page)
    await page.goto('/projectx-cli/backend')
    const nav = page.locator('.docs-nav:visible')
    await nav.getByRole('link', { name: /Installeren/ }).click()
    await expect(page).toHaveURL(/installeren$/)
    await nav.getByRole('link', { name: /Backend/ }).click()
    await expect(page).toHaveURL(/backend$/)
    await expect(page.locator('.docs-codeblock:visible').first()).toContainText('cd backend')
})
