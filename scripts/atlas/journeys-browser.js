const assert = require('node:assert/strict')
const { chromium } = require('playwright')
;(async () => {
	const browser = await chromium.launch({
		executablePath: '/usr/bin/chromium',
		args: ['--no-sandbox'],
	})
	try {
		for (const width of [1440, 390, 768]) {
			const page = await browser.newPage({
				viewport: { width, height: 860 },
				hasTouch: true,
			})
			page.on('pageerror', (e) => console.log(e.message.slice(0, 120)))
			page.setDefaultTimeout(90000)
			await page.goto(
				(process.env.ATLAS_URL || 'http://localhost:3000') +
					'/atlas?share=1&period=abraham',
				{ waitUntil: 'domcontentloaded' },
			)
			await page.addStyleTag({
				content: 'nextjs-portal{display:none!important}',
			})
			await page.locator('.journey-line').waitFor({ state: 'attached' })
			if (width >= 768) await page.locator('body > div aside').first().waitFor()
			else
				await page
					.getByRole('button', { name: 'Toggle sidebar' })
					.first()
					.waitFor()
			await page.waitForTimeout(500)
			const shot = async (id) =>
				page.screenshot({ path: '/tmp/' + id + width + '.png' })
			await shot('haran')
			const period = page.getByLabel('Period', { exact: true })
			await page.getByTitle('Next stage').click()
			await page.locator('.atlas-id-shechem .arrival').waitFor()
			await shot('shechem')
			await period.selectOption({ label: 'Wilderness of Sinai' })
			await page.locator('.atlas-id-wilderness-of-sinai .arrival').waitFor()
			await shot('sinai')
			await page.getByTitle('Previous stage').click()
			await page.locator('.atlas-id-rephidim .arrival').waitFor()
			await page.getByTitle('Period details').click()
			assert.equal(await page.locator('.linked-site').count(), 11)
			console.log(width, await page.locator('.atlas').boundingBox())
			assert.equal(await page.evaluate(() => document.body.scrollWidth), width)
			await page.close()
		}
	} finally {
		await browser.close()
	}
})()
