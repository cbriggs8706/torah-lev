import type { LessonSpec } from './curriculum'

// Pointed captions for existing recordings whose course rows contain only transliterations.
// Keep the source vocabulary unchanged. Keys are AwB vocabulary IDs.
export const fordText: Record<number, string> = {
	796: 'רֵד',
	797: 'עָלָה',
	798: 'יָרַד',
	803: 'מַעֲלוֹת',
	813: 'מִטּוֹת',
	815: 'שָׁכַב',
	817: 'שְׁכַב',
	819: 'שָׁכְבָה',
	820: 'שְׁתֵּי מִטּוֹת',
	3533: 'הַתְּאֵנִים הָאֵלֶּה',
	3534: 'הָעֲנָבִים הָאֵלֶּה',
	3535: 'הַזֵּיתִים הָאֵלֶּה',
	3544: 'הַסּוּסִים הָהֵם',
	3545: 'הָאֲנָשִׁים הָהֵם',
	3547: 'הָעֵצִים הָהֵם',
	3548: 'הוּא פֹּה בַמַּיִם',
	3549: 'הוּא שָׁם עַל רֹאשׁ הָהָר',
	3550: 'הוּא שָׁם תַּחַת עֵץ',
	3561: 'אִישׁ חָזָק',
	3562: 'אֲנָשִׁים חֲזָקִים',
	3564: 'אִישׁ רָפֶה',
	3565: 'אֲנָשִׁים רָפִים',
	3580: 'הַיַּלְדָּה שָׁכְבָה עַל הַמִּטָּה',
	3581: 'הָאִישׁ שָׁכַב בַּדֶּרֶךְ',
	3582: 'הָאִישׁ שָׁכַב עַל מִטָּתוֹ',
	3583: 'עֵבֶר הַיַּרְדֵּן',
	3584: 'עֵבֶר הַנָּהָר',
	3585: 'עֵבֶר הַדֶּרֶךְ',
	3586: 'שֻׁלְחָן וְשֵׁשׁ כִּסְּאוֹת סָבִיב לוֹ',
	3587: 'הַשֻּׁלְחָן עַל שְׂפַת הַיָּם',
	3588: 'הַנָּשִׁים עָבְרוּ אֶת הַדֶּרֶךְ',
}

export const ford: LessonSpec[] = [
	{
		number: 45,
		title: 'The grape pickers leave',
		focus: 'Follow a chain of actions. Listen for who went, rose and arrived.',
		steps: [
			{
				place: 'Home',
				scene:
					'Remember Abram’s call in Genesis 12. Which command tells one man to go?',
				choices: [290, 291, 292],
				gloss: ['go! (one man)', 'go! (one woman)', 'come! (one man)'],
			},
			{
				place: 'Field',
				scene: 'Continue the story as Abram obeys. Choose “and he went.”',
				choices: [637, 653, 657],
				gloss: ['and he went', 'and she went', 'and they went'],
			},
			{
				place: 'Market',
				scene:
					'At Hebron’s press, the forewoman stood up to greet you. Report “and she rose.”',
				choices: [640, 639, 658],
				gloss: ['and she arose', 'and he arose', 'and they arose'],
			},
			{
				place: 'Field',
				scene: 'She set off for the vines alone. Continue with “and she went.”',
				choices: [653, 654, 655],
				gloss: ['and she went', 'and she came', 'and she sat'],
			},
			{
				place: 'Market',
				scene:
					'The pickers finally reached the press. Finish with “and they came.”',
				choices: [659, 657, 660],
				gloss: ['and they came', 'and they went', 'and they sat'],
			},
		],
	},
	{
		number: 46,
		title: 'A message from Hebron',
		focus:
			'Track the sender, the messenger and the hand reaching out. Compare “with me” (אִתִּי) and “me” (אֹתִי).',
		steps: [
			{
				place: 'Market',
				scene:
					'One person will travel with you to announce the harvest. Ask for a messenger.',
				choices: [663, 664, 665],
				gloss: ['a messenger', 'messengers', 'knife'],
			},
			{
				place: 'Home',
				scene: 'The grower sent the first message himself. Say “he sent.”',
				choices: [682, 681, 680],
				gloss: ['he sent', 'you sent (one man)', 'I sent'],
			},
			{
				place: 'Field',
				scene:
					'A second message went out in your name. Answer the grower with “I sent.”',
				choices: [680, 681, 682],
				gloss: ['I sent', 'you sent (one man)', 'he sent'],
			},
			{
				place: 'Market',
				scene:
					'The porter reached out to take the message. Choose “he stretched out his hand.”',
				choices: [1735, 1787, 1788],
				gloss: [
					'he stretched out his hand',
					'the man blessed the young man',
					'the man read from the scroll',
				],
			},
		],
	},
	{
		number: 47,
		title: 'Baskets at the press',
		focus:
			'Ask how many with כַּמָּה. Distinguish a single fruit from a whole batch.',
		steps: [
			{
				place: 'Field',
				scene:
					'A buyer wants to taste one grape before choosing a basket. Name the sample.',
				choices: [690, 691, 692],
				gloss: ['grape', 'grapes', 'olive'],
			},
			{
				place: 'Market',
				scene:
					'The buyer will take the whole bunch. Name grapes in the plural.',
				choices: [691, 690, 693],
				gloss: ['grapes', 'grape', 'olives'],
			},
			{
				place: 'Field',
				scene:
					'The next order calls for figs to dry on mats. Name the fruit in the plural.',
				choices: [702, 701, 700],
				gloss: ['figs', 'fig', 'pomegranates'],
			},
			{
				place: 'Market',
				scene:
					'The last basket holds several pomegranates. Tell the buyer what is inside.',
				choices: [700, 699, 702],
				gloss: ['pomegranates', 'pomegranate', 'figs'],
			},
			{
				place: 'Home',
				scene:
					'The host offers milk, wine or honey. Ask for milk to share with the pickers.',
				choices: [696, 695, 694],
				gloss: ['milk', 'wine', 'honey'],
			},
		],
	},
	{
		number: 48,
		title: 'Here or over there',
		focus:
			'Point out goods with “here” and “there.” Distinguish these from those.',
		steps: [
			{
				place: 'Field',
				scene:
					'The grower asks where to spread the mats. Point at your feet and say “here.”',
				choices: [720, 719, 362],
				gloss: ['here', 'there', 'now'],
			},
			{
				place: 'Market',
				scene: 'The first basket is beside you. Ask for these figs.',
				choices: [3533, 3534, 3535],
				gloss: ['these figs', 'these grapes', 'these olives'],
			},
			{
				place: 'Field',
				scene:
					'The second batch is across the terrace. Point to it and say “there.”',
				choices: [719, 720, 362],
				gloss: ['there', 'here', 'now'],
			},
			{
				place: 'Field',
				scene:
					'Describe the distant trees that mark the far end of the terrace. Say “those trees.”',
				choices: [3547, 3544, 3545],
				gloss: ['those trees', 'those horses', 'those men'],
			},
		],
	},
	{
		number: 49,
		title: 'The road back to Bethlehem',
		focus: 'Call one person back and distinguish who returned.',
		steps: [
			{
				place: 'Field',
				scene: 'A man is leaving without his basket. Call to him, “Return!”',
				choices: [729, 730, 733],
				gloss: ['return! (one man)', 'return! (one woman)', 'he returned'],
			},
			{
				place: 'Market',
				scene: 'A woman has left her share of figs behind. Call her back.',
				choices: [730, 729, 735],
				gloss: ['return! (one woman)', 'return! (one man)', 'she returned'],
			},
			{
				place: 'Well',
				scene: 'The woman came back for her share. Report “she returned.”',
				choices: [735, 733, 738],
				gloss: ['she returned', 'he returned', 'they returned'],
			},
			{
				place: 'Home',
				scene:
					'Your whole party has reached Bethlehem. Tell the family “we returned.”',
				choices: [737, 731, 738],
				gloss: ['we returned', 'I returned', 'they returned'],
			},
			{
				place: 'Oven',
				scene:
					'As the others spread the fruit to dry, report your own return. Say “I returned.”',
				choices: [731, 733, 737],
				gloss: ['I returned', 'he returned', 'we returned'],
			},
		],
	},
	{
		number: 50,
		title: 'Room for visitors',
		focus:
			'Name a place or several places. Address a group and describe where people are.',
		steps: [
			{
				place: 'Home',
				scene:
					'A visitor needs just one place to rest. Give the singular word for place.',
				choices: [744, 745, 421],
				gloss: ['place', 'places', 'city'],
			},
			{
				place: 'Field',
				scene: 'More people arrive. Ask for several places.',
				choices: [745, 744, 423],
				gloss: ['places', 'place', 'cities'],
			},
			{
				place: 'Market',
				scene:
					'Point out the shaded resting area to the group. Call “Look!” to all of them.',
				choices: [750, 554, 508],
				gloss: ['look! (group)', 'go! (group)', 'listen! (one man)'],
			},
			{
				place: 'Field',
				scene:
					'A traveler is looking for his brother. Tell him “He is there under a tree.”',
				choices: [3550, 3549, 3548],
				gloss: [
					'he is there under a tree',
					'he is there on the mountaintop',
					'he is here in the water',
				],
			},
		],
	},
	{
		number: 51,
		title: 'A meal in the shade',
		focus:
			'Describe a shortage and distinguish one weak traveler from a group.',
		steps: [
			{
				place: 'Market',
				scene:
					'The Jericho party has almost no food. Describe what remains as “a little.”',
				choices: [753, 697, 511],
				gloss: ['a little', 'food', 'fruit'],
			},
			{
				place: 'Well',
				scene: 'One man is too weak to carry water. Identify “a weak man.”',
				choices: [3564, 3561, 3565],
				gloss: ['a weak man', 'a strong man', 'weak men'],
			},
			{
				place: 'Field',
				scene: 'Several men offer to carry his loads. Identify the strong men.',
				choices: [3562, 3561, 3565],
				gloss: ['strong men', 'a strong man', 'weak men'],
			},
			{
				place: 'Oven',
				scene:
					'Give the resting traveler dried figs. Ask the host for bread and water to go with them.',
				choices: [1863, 1862, 1865],
				gloss: ['bread and water', 'bread and meat', 'fruit and oil'],
			},
		],
	},
	{
		number: 52,
		title: 'Salt for the journey',
		focus: 'Recount events in order. Listen for the shift from “I” to “we.”',
		steps: [
			{
				place: 'Market',
				scene:
					'At Jericho, report your journey to the Salt Sea. Begin with “and I went.”',
				choices: [762, 773, 768],
				gloss: ['and I went', 'and we went', 'and I returned'],
			},
			{
				place: 'Field',
				scene: 'You collected the salt yourself. Continue with “and I took.”',
				choices: [764, 774, 771],
				gloss: ['and I took', 'and we took', 'and I gave'],
			},
			{
				place: 'Market',
				scene: 'A porter carried the first load ahead. Say “and I sent.”',
				choices: [769, 764, 771],
				gloss: ['and I sent', 'and I took', 'and I gave'],
			},
			{
				place: 'Well',
				scene: 'You stopped at a fresh spring. Add “and I drank.”',
				choices: [770, 767, 765],
				gloss: ['and I drank', 'and I sat', 'and I arose'],
			},
			{
				place: 'Home',
				scene:
					'Your companions joined you on the road back. Finish with “and we returned.”',
				choices: [778, 768, 773],
				gloss: ['and we returned', 'and I returned', 'and we went'],
			},
		],
	},
	{
		number: 53,
		title: 'A lookout above Jericho',
		focus:
			'Report a climb and direct the guide down. Connect the climb to the reading about King Josiah.',
		steps: [
			{
				place: 'Home',
				scene: 'Ask the host for the steps leading up to the lookout.',
				choices: [803, 781, 744],
				gloss: ['steps', 'roof', 'place'],
			},
			{
				place: 'Market',
				scene: 'Point out the lookout itself. Name the roof.',
				choices: [781, 803, 744],
				gloss: ['roof', 'steps', 'place'],
			},
			{
				place: 'Home',
				scene: 'The guide climbed up to look for the ford. Say “he went up.”',
				choices: [797, 798, 796],
				gloss: ['he went up', 'he came down', 'come down! (one man)'],
			},
			{
				place: 'Well',
				scene: 'The path is clear. Tell the guide “Come down!”',
				choices: [796, 797, 798],
				gloss: ['come down! (one man)', 'he went up', 'he came down'],
			},
			{
				place: 'Home',
				scene:
					'Recall the public reading in Josiah’s day. Which sentence says the man read from the scroll?',
				choices: [1788, 1789, 1790],
				gloss: [
					'the man read from the scroll',
					'the man saw the fire',
					'the man saw the river',
				],
			},
		],
	},
	{
		number: 54,
		title: 'A room for the night',
		focus:
			'Locate the entrance and distinguish a request to lie down from a report of who rested.',
		steps: [
			{
				place: 'Home',
				scene: 'At dusk a host points to the entrance. Name the opening.',
				choices: [807, 781, 803],
				gloss: ['entrance', 'roof', 'steps'],
			},
			{
				place: 'Market',
				scene: 'Two travelers need separate sleeping places. Ask for two beds.',
				choices: [820, 813, 745],
				gloss: ['two beds', 'beds', 'places'],
			},
			{
				place: 'Home',
				scene:
					'One man is still standing after the long walk. Invite him to lie down.',
				choices: [817, 815, 819],
				gloss: ['lie down! (one man)', 'he lay down', 'she lay down'],
			},
			{
				place: 'Well',
				scene:
					'The host asks about the woman who arrived first. Say “she lay down.”',
				choices: [819, 815, 817],
				gloss: ['she lay down', 'he lay down', 'lie down! (one man)'],
			},
			{
				place: 'Home',
				scene:
					'Tell the host where the man rested. Say “The man lay down on his bed.”',
				choices: [3582, 3581, 3580],
				gloss: [
					'the man lay down on his bed',
					'the man lay down on the road',
					'the girl lay down on the bed',
				],
			},
		],
	},
	{
		number: 55,
		title: 'Across the Jordan',
		focus:
			'Distinguish the far side of the road from the far side of the river. Report who crossed.',
		steps: [
			{
				place: 'Well',
				scene:
					'The guide has spotted the crossing. Report “The man saw the river.”',
				choices: [1790, 1788, 1789],
				gloss: [
					'the man saw the river',
					'the man read from the scroll',
					'the man saw the fire',
				],
			},
			{
				place: 'Market',
				scene:
					'Where should the supplies go? Name the far side of the Jordan explicitly.',
				choices: [3583, 3584, 3585],
				gloss: [
					'the far side of the Jordan',
					'the far side of the river',
					'the far side of the road',
				],
			},
			{
				place: 'Field',
				scene:
					'The guide crossed first. Speak as the guide and say “I crossed.”',
				choices: [825, 826, 731],
				gloss: ['I crossed', 'they crossed', 'I returned'],
			},
			{
				place: 'Flock',
				scene:
					'The herders have reached the opposite bank. Report “they crossed.”',
				choices: [826, 825, 738],
				gloss: ['they crossed', 'I crossed', 'they returned'],
			},
			{
				place: 'Home',
				scene:
					'A meal awaits everyone. Choose the table with six chairs around it.',
				choices: [3586, 3587, 3588],
				gloss: [
					'a table with six chairs around it',
					'the table is by the seashore',
					'the women crossed the road',
				],
			},
		],
	},
]
