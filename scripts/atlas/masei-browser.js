const assert = require('node:assert/strict')
const { chromium } = require('playwright')
;(async () => {
	const browser = await chromium.launch({
		executablePath: '/usr/bin/chromium',
		args: ['--no-sandbox'],
	})
	try {
		for (const width of [390, 1440]) {
			const page = await browser.newPage({
				viewport: { width, height: 860 },
				hasTouch: true,
			})
			page.setDefaultTimeout(75000)
			page.on('pageerror', (e) => console.log(e.message.slice(0, 130)))
			await page.goto(
				(process.env.ATLAS_URL || 'http://localhost:3000') +
					'/atlas?share=1&period=exodus',
				{ waitUntil: 'domcontentloaded' },
			)
			await page.addStyleTag({
				content: 'nextjs-portal{display:none!important}',
			})
			const shot = async (name) =>
				page.screenshot({ path: '/tmp/masei-' + name + width + '.png' })
			await page.locator('.arrival bdi').waitFor()
			await shot('map')
			await page.locator('.arrival bdi').tap()
			await page.locator('.pesukim:not(.readings)').waitFor()
			await shot('text')
			assert.equal(await page.locator('.pesukim sup').count(), 3)
			await page.getByTitle('Next stop').tap()
			await page
				.locator('.pesukim:not(.readings)')
				.getByText('Bamidbar 33:5–6', { exact: true })
				.waitFor()
			await page.locator('.masei-open').tap()
			assert.equal(await page.locator('.station').count(), 42)
			await shot('list')
			await page.locator('.station').last().tap()
			await page
				.locator('.pesukim:not(.readings)')
				.getByText('Bamidbar 33:48–49', { exact: true })
				.waitFor()
			await page.getByTitle('Close', { exact: true }).tap()
			await shot('end')
			await page.locator('.journey-key').tap()
			await page.locator('.pesukim:not(.readings)').waitFor()
			assert.equal(await page.evaluate(() => document.body.scrollWidth), width)
			console.log(width, 'passed')
			await page.close()
		}
	} finally {
		await browser.close()
	}
})()
