const assert = require('node:assert/strict')
const { chromium } = require('playwright')
;(async () => {
	const browser = await chromium.launch({
		executablePath: '/usr/bin/chromium',
		args: ['--no-sandbox'],
	})
	try {
		for (const [width, height, period, title] of [
			[390, 844, 'slavery', 'Slavery in Egypt'],
			[1440, 920, 'persia', 'Persian rule'],
		]) {
			const page = await browser.newPage({
				viewport: { width, height },
				hasTouch: true,
			})
			await page.goto(
				(process.env.ATLAS_URL || 'http://localhost:3000') +
					'/atlas?share=1&period=' +
					period,
				{ waitUntil: 'domcontentloaded' },
			)
			await page.locator('.featured').first().waitFor()
			await page.addStyleTag({
				content: 'nextjs-portal{display:none!important}',
			})
			await page.waitForTimeout(700)
			await page.screenshot({ path: 'docs/atlas/' + period + '.png' })
			assert.equal(await page.locator('.territory').count(), 0)
			assert.equal(
				await page.locator('.period option:checked').innerText(),
				title,
			)
			const labels = await page.locator('.featured bdi').allTextContents()
			console.log(title, labels)
			assert.ok(labels.length >= 2 && labels.every((x) => /[א-ת]/.test(x)))
			await page.locator('.featured bdi').first().tap()
			await page.locator('.entry h3').waitFor()
			assert.match(await page.locator('.entry h3').innerText(), /[A-Za-z]/)
			await page.getByTitle('Period details').tap()
			await page.locator('.linked-site').first().waitFor()
			await page.reload({ waitUntil: 'domcontentloaded' })
			await page.locator('.territory').first().waitFor()
			await page.close()
		}
	} finally {
		await browser.close()
	}
})()
