// Genera docs/CV-Franco-Caro-Lobos.pdf a partir de cv/cv.html.
// Uso: node cv/exportar.js
const path = require('path');
const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('file://' + path.join(__dirname, 'cv.html'));
    await page.waitForLoadState('networkidle');
    await page.pdf({ path: path.join(__dirname, '..', 'docs', 'CV-Franco-Caro-Lobos.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
    await browser.close();
})();
