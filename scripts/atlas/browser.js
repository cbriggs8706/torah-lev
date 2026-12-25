const assert = require('node:assert/strict')
const { chromium } = require('playwright')
;(async () => {
	const browser = await chromium.launch({
		executablePath: '/usr/bin/chromium',
		args: ['--no-sandbox'],
	})
	try {
		const page = await browser.newPage({ hasTouch: true })
		page.setDefaultTimeout(45000)
		const errors = []
		page.on('pageerror', (e) => {
			console.log(e.stack)
			errors.push(e.message)
		})
		for (const [width, height] of [
			[1440, 920],
			[390, 844],
			[375, 740],
			[430, 910],
			[768, 1024],
			[1024, 768],
			[1920, 1080],
			[844, 390],
		]) {
			await page.setViewportSize({ width, height })
			await page.goto(
				(process.env.ATLAS_URL || 'http://localhost:3000') +
					'/atlas?lang=hebrew',
				{ waitUntil: 'domcontentloaded', timeout: 90000 },
			)
			await page.waitForSelector('.place', { timeout: 90000 })
			await page.waitForTimeout(550)
			await page.addStyleTag({
				content: 'nextjs-portal{display:none!important}',
			})
			const shot = async (name) => {
				await page.waitForTimeout(300)
				await page.screenshot({ path: 'docs/atlas/' + name + '.png' })
			}
			assert.equal(await page.evaluate(() => document.body.scrollWidth), width)
			console.log(
				width,
				await page.evaluate(() => [
					document.body.scrollWidth,
					document.querySelectorAll('.place').length,
					location.search,
				]),
			)
			if (width === 1440 || width === 390) {
				const bearing = () => new URL(page.url()).searchParams.get('up')
				assert.equal(bearing(), 'east')
				await shot(width === 1440 ? 'east-desktop' : 'east-mobile')
				const position = (name) =>
					page
						.locator('.atlas-label.atlas-id-' + name.toLowerCase())
						.first()
						.boundingBox()
				const reuben = await position('Reuben')
				const judah = await position('Judah')
				assert.ok(reuben.y < judah.y)
				const tribeSize = () =>
					page
						.locator('.territory bdi')
						.first()
						.evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
				const overview = await tribeSize()
				assert.ok(overview >= 24)
				await page.getByTitle('Zoom in').click()
				await page.waitForFunction(
					(size) =>
						parseFloat(
							getComputedStyle(document.querySelector('.territory bdi'))
								.fontSize,
						) > size,
					overview,
				)
				await page.getByTitle('Zoom in').click()
				await page.waitForFunction(
					(size) =>
						parseFloat(
							getComputedStyle(document.querySelector('.territory bdi'))
								.fontSize,
						) >
						size + 4,
					overview,
				)
				await shot(width === 1440 ? 'zoom-desktop' : 'zoom-mobile')
				await page.getByTitle('Reset view').click()
				await page.getByTitle('Switch to north up').click()
				await page.getByTitle('Reset view').click()
				assert.equal(bearing(), 'north')
				assert.ok((await position('Reuben')).x > (await position('Judah')).x)
			}
			if (width === 1440) {
				await page.getByTitle('Tribal legend').click()
				await shot('desktop')
				await page.getByTitle('Close', { exact: true }).click()
				await shot('completed')
				await page.getByLabel('Label language').selectOption('plain')
				await shot('unpointed')
				await page.getByLabel('Label language').selectOption('hebrew')
				await page.getByTitle('Tribal legend').click()
				await page
					.getByRole('button', { name: /^Judah י/ })
					.first()
					.click({ timeout: 20000 })
				await shot('judah')
				await page.getByTitle('Close', { exact: true }).click()
				await page.getByTitle('Tribal legend').click()
				await page.getByRole('button', { name: /^Manasseh מ/ }).click()
				await shot('manasseh')
				await page.getByTitle('Close', { exact: true }).click()

				await page
					.getByLabel('Period', { exact: true })
					.selectOption({ label: 'Across the Jordan' })
				await shot('early')
				assert.equal(await page.locator('.territory').count(), 3)
				await page.getByTitle('Full screen').click()
				await shot('fullscreen')
				await page.getByTitle('Full screen').click()
			}
			if (width === 390) {
				await shot('mobile')
				await page.getByLabel('Search atlas').fill('שכם')
				await page.getByLabel('Search atlas').press('Enter')
				await shot('city')
				const url = page.url()
				assert.match(url, /place=shechem/)
				await page.goto(url + '&share=1', { waitUntil: 'domcontentloaded' })
				await page.locator('.entry h3').waitFor()
				assert.equal(await page.locator('.entry h3').innerText(), 'Shechem')
				await page.getByTitle('Close', { exact: true }).tap()
				await page
					.getByLabel('Period', { exact: true })
					.selectOption({ label: 'Persian rule' })
				await page.getByTitle('Playback speed').selectOption('4')
				await page.getByTitle('Play', { exact: true }).tap()
				await page.getByTitle('Pause').tap()
				await page.getByTitle('Play', { exact: true }).tap()
				await page.waitForFunction(
					() =>
						document.querySelector('input[type=range]').value ===
						document.querySelector('input[type=range]').max,
				)
				await page.waitForTimeout(950)
				assert.ok(await page.getByTitle('Play', { exact: true }).isDisabled())
				await page.getByLabel('Biblical sequence').press('Home')
				assert.equal(await page.locator('.territory').count(), 0)
				await page.getByTitle('Reset period').tap()
				await page.getByTitle('Measure distance').tap()
				await page.touchscreen.tap(110, 340)
				await page.touchscreen.tap(160, 390)
				assert.match(await page.locator('output').innerText(), /km/)
				await page.getByTitle('Measure distance').tap()
				const client = await page.context().newCDPSession(page)
				async function swipe(pinch) {
					const dispatch = (type, touchPoints) =>
						client.send('Input.dispatchTouchEvent', { type, touchPoints })
					for (let n = 0; n < 8; n++) {
						const pts = [{ x: 145 - n * 8, y: 360 }]
						if (pinch) pts.push({ x: 245 + n * 8, y: 360 })
						await dispatch(n ? 'touchMove' : 'touchStart', pts)
						await page.waitForTimeout(65)
					}
					await dispatch('touchEnd', [])
					await page.waitForTimeout(900)
				}
				const view = () =>
					new URL(page.url()).searchParams.get('view').split(',').map(Number)
				const before = view()
				await swipe(false)
				assert.notEqual(before[1], view()[1])
				await swipe(true)
				assert.ok(view()[2] > before[2])
			}
		}
		assert.deepEqual(errors, [])
	} finally {
		await browser.close()
	}
})()
