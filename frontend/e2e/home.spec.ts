import { expect, test, type Page } from '@playwright/test'
import en from '../messages/en.json'
import nl from '../messages/nl.json'
import fr from '../messages/fr.json'
import de from '../messages/de.json'

const MESSAGES = { en, nl, fr, de }
const LOCALES = Object.keys(MESSAGES) as (keyof typeof MESSAGES)[]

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
    test(`startpagina in het ${locale.toUpperCase()}`, async ({ page, context }, testInfo) => {
        // next-intl onthoudt de taal in de cookie NEXT_LOCALE
        await context.addCookies([{ name: 'NEXT_LOCALE', value: locale, url: 'http://localhost:3100' }])
        const errors = watchErrors(page)
        await page.goto('/')

        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(MESSAGES[locale].home.title)
        await expect(page.getByText(MESSAGES[locale].home.intro)).toBeVisible()
        await expectNoOverflow(page)
        expect(errors, 'fouten in de console').toEqual([])

        await page.screenshot({ path: `e2e/screenshots/${testInfo.project.name}-${locale}.png`, fullPage: true })
        await expect(page).toHaveScreenshot(`${locale}.png`, { fullPage: true })
    })
}

test('de taalkeuze wisselt de taal en onthoudt ze', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('combobox').selectOption('de')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(MESSAGES.de.home.title)
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(MESSAGES.de.home.title)
})
