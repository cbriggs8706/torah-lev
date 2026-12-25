const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
	const browser = await chromium.launch({
		executablePath: '/usr/bin/chromium',
		args: ['--no-sandbox'],
	})
	try {
		for (const [width, height, file] of [
			[390, 844, 'mobile'],
			[1440, 920, 'desktop'],
		]) {
			const page = await browser.newPage({
				viewport: { width, height },
				hasTouch: true,
			})
			const errors = []
			page.on('pageerror', (error) => errors.push(error.message))
			page.setDefaultTimeout(60000)
			await page.goto(
				(process.env.ATLAS_URL || 'http://localhost:3000') +
					'/atlas?lang=both&view=world',
				{ waitUntil: 'domcontentloaded' },
			)
			await page.locator('.territory').first().waitFor()
			assert.equal(
				await page.getByLabel('Label language').inputValue(),
				'hebrew',
			)
			assert.equal(await page.locator('.place bdi + bdi').count(), 0)
			await page.locator('.territory').first().tap()
			await page.locator('.entry h3').waitFor()
			assert.match(await page.locator('.entry h3').innerText(), /[A-Za-z]/)
			await page.getByTitle('Close', { exact: true }).tap()
			await page.locator('.territory').first().waitFor()
			await page.addStyleTag({
				content: 'nextjs-portal{display:none!important}',
			})
			await page.getByTitle('Layers', { exact: true }).click()
			await page.getByRole('button', { name: 'Biblical World' }).click()
			await page.evaluate(async () => {
				const img = new Image()
				img.src = '/atlas/relief.webp'
				await img.decode()
			})
			await page.waitForTimeout(1200)
			for (const name of ['מִצְרַיִם', 'חָרָן', 'הַיְאֹר', 'אַשּׁוּר'])
				assert.ok(
					await page.locator('.place').getByText(name, { exact: true }).count(),
					name,
				)
			await page.screenshot({ path: 'docs/atlas/world-' + file + '.png' })
			await page.locator('.atlas-label.atlas-id-egypt bdi').tap()
			await page.locator('.entry h3').waitFor()
			assert.equal(await page.locator('.entry h3').innerText(), 'Egypt')
			await page.getByTitle('Close', { exact: true }).tap()
			await page.getByLabel('Label language').selectOption('en')
			await page.reload({ waitUntil: 'domcontentloaded' })
			await page.locator('.territory').first().waitFor()
			assert.equal(
				await page.getByLabel('Label language').inputValue(),
				'hebrew',
			)
			console.log(
				width,
				page.url(),
				await page.locator('.place').allTextContents(),
			)
			for (const [query, id] of [
				['mitzraim', 'egypt'],
				['hayaor', 'nile'],
				['חָרָן', 'haran'],
				['Assyria', 'assyria'],
			]) {
				const search = page.getByLabel('Search atlas')
				await search.fill(query)
				await search.press('Enter')
				await page.waitForURL((url) => url.searchParams.get('place') === id)
				await page.locator('.entry h3').waitFor()
				assert.equal(
					(await page.locator('.entry h3').innerText()).toLowerCase(),
					id,
				)
				await page.locator('.place.chosen').first().waitFor()
				if (id === 'nile')
					await page.screenshot({ path: 'docs/atlas/nile-' + file + '.png' })
				await page.getByTitle('Close', { exact: true }).click()
			}
			assert.deepEqual(errors, [])
			await page.close()
		}
	} finally {
		await browser.close()
	}
})()
