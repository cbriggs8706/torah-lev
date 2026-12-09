import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

// --source-root reproduces the missing mobile highlighting against clean main.
const sourceArg = process.argv.indexOf('--source-root')
const sourceRoot = sourceArg < 0 ? process.cwd() : path.resolve(process.argv[sourceArg + 1])
const baselineOnly = sourceArg >= 0
const read = (file: string) => JSON.parse(fs.readFileSync(file, 'utf8'))
const dataRoot = path.join(process.cwd(), 'lib/data/hebrew/verbs')
const specimens = read(path.join(dataRoot, 'paal/past.json'))
const fixture = specimens.find((table: { strongs: number }) => table.strongs === 3789)
const keys = ['past', 'present', 'future', 'imperative', 'infinitive', 'vayyiqtol']
const renderers = new Map()

async function load(layout: string, tense: string) {
	const id = `${layout}-${tense}`
	if (!renderers.has(id)) {
		const file = path.join(sourceRoot, `components/hebrew/hebrew-verb-${layout}-${tense}.tsx`)
		renderers.set(id, (await import(pathToFileURL(file).href)).default)
	}
	return renderers.get(id)
}

async function main() {
	const PastCard = await load('card', 'past')
	const html = renderToStaticMarkup(createElement(PastCard, { data: fixture, title: 'Past' }))
	assert.match(html, /text-red-500/, 'Mobile past chart must render the supplied red highlights')
	assert.match(html, /lang="he"/, 'Hebrew words must carry their language annotation')
	assert.match(html, /Reconstructed paradigm form/, 'Reconstruction labels must remain visible')
	if (baselineOnly) return

	let tables = 0
	let words = 0
	for (const stem of fs.readdirSync(dataRoot, { withFileTypes: true }).filter(entry => entry.isDirectory())) {
		for (const tense of keys) {
			for (const table of read(path.join(dataRoot, stem.name, `${tense}.json`))) {
				const expected = table.rows.map((row: { hebrew: { char: string }[] }) => row.hebrew.map(part => part.char).join('') || 'Form unavailable')
				for (const layout of ['card', 'chart']) {
					const Component = await load(layout, tense)
					const markup = renderToStaticMarkup(createElement(Component, { data: table, title: tense }))
					const actual = Array.from(markup.matchAll(/role="img" aria-label="([^"]*)"/g), match => match[1])
					assert.deepEqual([...actual].sort(), [...expected].sort(), `${stem.name}/${tense}/${table.strongs}/${layout}: every form must appear exactly once`)
					for (const row of table.rows) {
						if (row.status === 'unavailable') assert.ok(row.note && markup.includes(row.note), 'Unavailable form needs its explanation')
						if (row.status === 'reconstructed') assert.match(markup, /Reconstructed paradigm form/)
					}
					words += actual.length
				}
				tables++
			}
		}
	}
	assert.equal(tables, 642)
	assert.equal(words, 3531 * 2)
	console.log(`Hebrew rendering regression passed: ${tables} tables, ${words} desktop/mobile cells.`)
}

main().catch(error => {
	console.error(error)
	process.exitCode = 1
})
