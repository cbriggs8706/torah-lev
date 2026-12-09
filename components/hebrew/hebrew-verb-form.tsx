import type { ConjugationFormMetadata, HebrewChar } from '@/types/hebrew/verbs'

/** Keep each Hebrew grapheme intact while coloring its marks independently.
 * Browsers can ignore a combining mark's span color and use the base letter's
 * color. Paint the complete grapheme red, then cover unchanged glyphs in black.
 * Both layers have the same font and advance width, so niqqud stay attached.
 */
export default function HebrewVerbForm({ row }: {
	row: ConjugationFormMetadata & { hebrew: HebrewChar[] }
}) {
	const text = row.hebrew.map((part) => part.char).join('')
	const graphemes: HebrewChar[][] = []
	for (const part of row.hebrew) {
		if (/[א-ת]/u.test(part.char) || !graphemes.length) graphemes.push([])
		graphemes[graphemes.length - 1].push(part)
	}
	return (
		<>
			<span dir="rtl" lang="he" className="inline-flex text-black" role="img" aria-label={text || 'Form unavailable'}>
				{row.status === 'unavailable' ? '—' : graphemes.map((parts, index) => {
					const complete = parts.map((part) => part.char).join('')
					const unchanged = parts.filter((part) => part.class !== 'text-red-500').map((part) => part.char).join('')
					return (
						<span key={index} className="relative inline-block whitespace-nowrap text-red-500" aria-hidden="true">
							{complete}
							{!!unchanged && <span className="pointer-events-none absolute inset-0 text-black">{unchanged}</span>}
						</span>
					)
				})}
			</span>
			{(row.status === 'reconstructed' || row.note || row.alternatives?.length) && (
				<span className="mt-1 block max-w-64 text-xs font-sans font-normal leading-normal text-neutral-600" dir="ltr">
					{row.status === 'reconstructed' && <span className="block">Reconstructed paradigm form</span>}
					{row.note && <span className="block">{row.note}</span>}
					{!!row.alternatives?.length && <span className="block">Variants: <span lang="he" dir="rtl">{row.alternatives.join(' / ')}</span></span>}
				</span>
			)}
		</>
	)
}
