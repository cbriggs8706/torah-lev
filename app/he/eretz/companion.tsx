import { useState } from 'react'
import { shuffled } from './curriculum'
import { inlineHebrew } from './inline-hebrew'

// Optional print review. These applications do not change the lesson or award goods.
export const reviews: Record<number, [string, string, string, string]> = {
	3: [
		'The families need several tents. Which sign marks them?',
		'אֹהָלִים',
		'אֹהֶל',
		'בָּתִּים',
	],
	4: [
		'The gatekeeper greets several women. Which “you” fits?',
		'אַתֶּן',
		'אַתֶּם',
		'אַתְּ',
	],
	5: [
		'Keep the father and son together at supper.',
		'אָב וּבֵן',
		'אָב וּבַת',
		'אֵם וּבֵן',
	],
	6: [
		'From the field, pass the tree and climb the mountain. Name the last landmark.',
		'הַר',
		'עֵץ',
		'שָׂדֶה',
	],
	8: [
		'The guide holds up both hands. Which word describes the pair?',
		'יָדַיִם',
		'יָד',
		'עֵינַיִם',
	],
	11: [
		'Which words identify Joseph’s cow on the road?',
		'פָּרַת יוֹסֵף',
		'בֵּית יוֹסֵף',
		'פָּרַת יְהוּדָה',
	],
	12: [
		'Load three jars for the climb. Remember that כַּד is masculine.',
		'שְׁלֹשָׁה כַדִּים',
		'אַרְבָּעָה כַדִּים',
		'שְׁנֵי כַדִּים',
	],
	14: [
		'The water carrier is holding the jar above her head. Name the body part.',
		'רֹאשׁ',
		'יָד',
		'רֶגֶל',
	],
	24: [
		'At the spring the host asks מַה־יֵּשׁ בְּכוֹסְךָ? Name the water in your cup.',
		'מַיִם',
		'מֶלַח',
		'דָּג',
	],
	30: [
		'Dust is in both eyes. Tell the guide “my eyes.”',
		'עֵינַי',
		'עֵינִי',
		'עֵינֵינוּ',
	],
	35: [
		'In the reading from 1 Kings 22, identify the king’s prophets.',
		'נְבִיאֵי הַמֶּלֶךְ',
		'בְּנֵי הַמֶּלֶךְ',
		'בֵּית הַמֶּלֶךְ',
	],
	39: [
		'The reader mentions Huram, king of Tyre. Select his city.',
		'צֹר',
		'לְבָנוֹן',
		'בֵּית־אֵל',
	],
	41: [
		'In the account of Solomon, which expression means “just as he spoke to him”?',
		'כַּאֲשֶׁר דִּבֶּר־לוֹ',
		'כַּאֲשֶׁר דִּבֶּר־לִי',
		'כַּאֲשֶׁר דִּבֶּר־לָהּ',
	],
	44: [
		'Genesis 22 describes an animal caught by its horns. Find the ram.',
		'אַיִל',
		'עֵז',
		'פַּר',
	],
	45: [
		'In Genesis 12 Abram hears לֶךְ־לְךָ. Continue the account with “and he went.”',
		'וַיֵּלֶךְ',
		'וַתֵּלֶךְ',
		'וַיָּקָם',
	],
	53: [
		'The reader recounts Josiah’s ascent in 2 Kings 23. Which scroll is the Book of the Torah?',
		'סֵפֶר הַתּוֹרָה',
		'בֵּית הַמֶּלֶךְ',
		'סֵפֶר הַמֶּלֶךְ',
	],
}
export function Companion({ n }: { n: number }) {
	const [options, set] = useState<string[]>([])
	const [answer, choose] = useState('')
	if (!reviews[n]) return null
	const [prompt, target, ...rest] = reviews[n]
	return (
		<div className="companion">
			{options.length === 0 ? (
				<button onClick={() => set(shuffled([target, ...rest]))}>
					{n}b · Reading challenge
				</button>
			) : (
				<>
					<p>{inlineHebrew(prompt)}</p>
					{answer === target ? (
						<p role="status">
							Well done · <bdi lang="he">{answer}</bdi>
						</p>
					) : (
						<>
							{options.map((text) => (
								<button
									key={text}
									className="primary"
									lang="he"
									dir="rtl"
									onClick={() => choose(text)}
								>
									{text}
								</button>
							))}
							{answer && <p role="status">Try again</p>}
						</>
					)}
					<button
						onClick={() => {
							choose('')
							set([])
						}}
					>
						Close reading
					</button>
				</>
			)}
		</div>
	)
}
