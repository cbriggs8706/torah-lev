const { chromium } = require('playwright')
const assert = require('node:assert/strict')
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
			await page.goto(
				(process.env.ATLAS_URL || 'http://localhost:3000') + '/atlas',
				{ waitUntil: 'domcontentloaded' },
			)
			await page.addStyleTag({
				content: 'nextjs-portal{display:none!important}',
			})
			await page.locator('.territory').first().waitFor()
			for (const name of [
				'Jerusalem',
				'Jordan River',
				'Mount Sinai',
				'Rameses',
			]) {
				const input = page.getByLabel('Search atlas')
				await input.fill(name)
				await input.press('Enter')
				await page
					.locator('.entry h3')
					.getByText(name, { exact: true })
					.or(page.locator('.entry h3').filter({ hasText: name }))
					.first()
					.waitFor()
				await page.locator('.readings p[lang=he]').waitFor()
				if (name === 'Jerusalem') {
					const before = await page.locator('.readings a').innerText()
					await page.getByTitle('Next pasuk').tap()
					assert.notEqual(await page.locator('.readings a').innerText(), before)
					await page
						.getByLabel('Jump to book')
						.selectOption({ label: 'Psalms' })
					assert.match(await page.locator('.readings a').innerText(), /Psalms/)
				}
				if (name === 'Jordan River')
					assert.equal(
						await page.locator('.readings a').innerText(),
						'Genesis 32:11',
					)
				if (name === 'Rameses')
					assert.equal(await page.locator('.pesukim').count(), 2)
				if (name !== 'Rameses')
					await page.screenshot({
						path: '/tmp/reading-' + width + name.replaceAll(' ', '') + '.png',
					})
				console.log(width, name)
				await page.getByTitle('Close', { exact: true }).tap()
			}
			await page.close()
		}
	} finally {
		await browser.close()
	}
})()
