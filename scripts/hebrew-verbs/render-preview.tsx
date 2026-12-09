/** Static review of the actual mobile cards and desktop tables, without auth or hydration.
 * Usage: pnpm exec tsx scripts/hebrew-verbs/render-preview.tsx /tmp/hebrew-verb-review
 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import fs from 'node:fs'
import path from 'node:path'
import PastCard from '../../components/hebrew/hebrew-verb-card-past'
import PresentCard from '../../components/hebrew/hebrew-verb-card-present'
import FutureCard from '../../components/hebrew/hebrew-verb-card-future'
import ImperativeCard from '../../components/hebrew/hebrew-verb-card-imperative'
import InfinitiveCard from '../../components/hebrew/hebrew-verb-card-infinitive'
import NarrativeCard from '../../components/hebrew/hebrew-verb-card-vayyiqtol'
import PastChart from '../../components/hebrew/hebrew-verb-chart-past'
import PresentChart from '../../components/hebrew/hebrew-verb-chart-present'
import FutureChart from '../../components/hebrew/hebrew-verb-chart-future'
import ImperativeChart from '../../components/hebrew/hebrew-verb-chart-imperative'
import InfinitiveChart from '../../components/hebrew/hebrew-verb-chart-infinitive'
import NarrativeChart from '../../components/hebrew/hebrew-verb-chart-vayyiqtol'

const output = process.argv[2] ?? '/tmp/hebrew-verb-review'
const cssPath = '.next/dev/static/chunks/app_globals_css_0w3-wzy._.single.css'
if (!fs.existsSync(cssPath)) throw new Error('Start pnpm dev and open a verb chart before generating this preview.')
const css = fs.readFileSync(cssPath, 'utf8')
const specimens = [['paal', 3789], ['paal', 5414], ['piel', 1696], ['hifil', 5221], ['hifil', 5046], ['hitpael', 7812], ['nifal', 7650]] as const
fs.mkdirSync(output, { recursive: true })
for (const [stem, strongs] of specimens) {
	const load = (tense: string) => JSON.parse(fs.readFileSync(`lib/data/hebrew/verbs/${stem}/${tense}.json`, 'utf8')).find((entry: { strongs: number }) => entry.strongs === strongs)
	const cards = <><PastCard title="Past" data={load('past')} /><PresentCard title="Present" data={load('present')} /><FutureCard title="Future" data={load('future')} /><ImperativeCard title="Imperative" data={load('imperative')} /><InfinitiveCard title="Infinitive" data={load('infinitive')} /><NarrativeCard title="Vayyiqtol" data={load('vayyiqtol')} /></>
	const charts = <><PastChart data={load('past')} /><PresentChart data={load('present')} /><FutureChart data={load('future')} /><ImperativeChart data={load('imperative')} /><InfinitiveChart data={load('infinitive')} /><NarrativeChart data={load('vayyiqtol')} /></>
	const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
	const page = (content: React.ReactNode) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body style="margin:0;padding:12px;background:white;color:black"><h1 style="font:20px sans-serif;margin-bottom:16px">${stem} · H${strongs}</h1>${renderToStaticMarkup(content)}</body></html>`
	const nav = specimens.map(([s, id]) => `<a href="${s}-${id}.html">${s} H${id}</a>`).join(' · ')
	const html = `<!doctype html><html><head><meta charset="utf-8"><title>Hebrew verb visual review</title></head><body style="font:16px sans-serif"><nav>${nav}</nav><h1>Mobile cards: ${stem} H${strongs}</h1><iframe title="Mobile cards at 390 pixels" style="width:390px;height:610px;border:1px solid #aaa" srcdoc="${escape(page(cards))}"></iframe><h1>Desktop tables</h1><iframe title="Desktop charts" style="width:1100px;height:700px;border:1px solid #aaa" srcdoc="${escape(page(charts))}"></iframe></body></html>`
	fs.writeFileSync(path.join(output, `${stem}-${strongs}.html`), html)
}
console.log(`Wrote seven desktop/mobile previews to ${output}`)
