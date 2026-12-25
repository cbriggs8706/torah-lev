// Keep English instructions at their normal size while isolating Hebrew runs.
export function inlineHebrew(text: string) {
	return text.split(/([\u0590-\u05ff\ufb1d-\ufb4f]+)/u).map((part, index) =>
		index % 2 ? (
			<bdi key={index} lang="he" dir="rtl">
				{part}
			</bdi>
		) : part,
	)
}
