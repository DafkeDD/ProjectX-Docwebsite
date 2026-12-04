import { defineConfig, devices } from '@playwright/test'

// npm run test:e2e: start de app zelf en test ze op desktop en gsm.
// npm run test:e2e:update: neemt de huidige screenshots als nieuwe referentie (na een bewuste wijziging).
export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    reporter: 'list',
    use: { baseURL: 'http://localhost:3100' },
    expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
    projects: [
        { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
        { name: 'mobile', use: { ...devices['Pixel 7'] } }
    ],
    webServer: {
        command: 'npm run build && npm run start -- -p 3100',
        url: 'http://localhost:3100',
        reuseExistingServer: !process.env.CI,
        timeout: 180_000
    }
})
