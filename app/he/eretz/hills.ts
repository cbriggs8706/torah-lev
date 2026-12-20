import type { LessonSpec } from './curriculum'

export const hills: LessonSpec[] = [
	{
		number: 33,
		title: 'The reserved loaf',
		focus:
			'Compare לָקַח לֶחֶם (he took bread) with לָקַח אֶת־הַלֶּחֶם (he took the bread). Look for the marker before a definite object.',
		steps: [
			{
				place: 'Market',
				scene:
					'The baker in Shechem wants to find a customer. Ask where the woman who took bread is.',
				choices: [1830, 1831, 1820],
				gloss: [
					'where is the woman who took bread?',
					'where is the woman who took a staff?',
					'where is the man who took a horse?',
				],
			},
			{
				place: 'Oven',
				scene:
					'One loaf belongs to a guest. In “take the bread,” which marker goes just before “the bread”?',
				choices: [495, 427, 184],
				gloss: ['definite object marker', 'with', 'take!'],
			},
			{
				place: 'Oven',
				scene:
					'The baker noticed the oven flame. Tell the guest, “The man saw the fire.”',
				choices: [1789, 1790, 1795],
				gloss: [
					'the man saw the fire',
					'the man saw the river',
					'the men saw the fire',
				],
			},
			{
				place: 'Home',
				scene:
					'Two visitors noticed it too. Change the report to “The men saw the fire.” Keep the same object marker.',
				choices: [1795, 1789, 1787],
				gloss: [
					'the men saw the fire',
					'the man saw the fire',
					'the man blessed the boy',
				],
			},
		],
	},
	{
		number: 34,
		title: 'Guests at the wool stall',
		focus:
			'Address one guest at a time. Compare שֵׁב and שְׁבִי, then קְרָא and קִרְאִי.',
		steps: [
			{
				place: 'Home',
				scene: 'An older man arrives from the hills. Invite him to sit.',
				choices: [504, 505, 502],
				gloss: ['sit, to a man', 'sit, to a woman', 'rise, to a man'],
			},
			{
				place: 'Market',
				scene: 'A woman brings wool to the stall. Offer her the other seat.',
				choices: [505, 504, 503],
				gloss: ['sit, to a woman', 'sit, to a man', 'rise, to a woman'],
			},
			{
				place: 'Market',
				scene: 'The wool order is ready. Ask the male reader to read it aloud.',
				choices: [506, 507, 508],
				gloss: ['read, to a man', 'read, to a woman', 'listen, to a man'],
			},
			{
				place: 'Flock',
				scene:
					'The shepherd missed the count. Ask him to listen as the order is repeated.',
				choices: [508, 501, 506],
				gloss: ['listen, to a man', 'speak, to a man', 'read, to a man'],
			},
		],
	},
	{
		number: 35,
		title: 'Beneath the tree',
		focus:
			'Change the speaker in עָלַי and עָלָיו. In the reading, link נְבִיאֵי הַמֶּלֶךְ as “the prophets of the king.”',
		steps: [
			{
				place: 'Field',
				scene:
					'A porter asks what the orchard has sent down to Shechem. Name the fruit.',
				choices: [511, 512, 380],
				gloss: ['fruit', 'work', 'bread'],
			},
			{
				place: 'Market',
				scene:
					'You have the fruit on your back. Complete the reply “The load is on me.”',
				choices: [513, 515, 516],
				gloss: ['on me', 'on him', 'on her'],
			},
			{
				place: 'Market',
				scene: 'A man takes over the load. Now tell the trader it is “on him.”',
				choices: [515, 513, 517],
				gloss: ['on him', 'on me', 'on them'],
			},
			{
				place: 'Flock',
				scene:
					'The last bundle lies in the shade. Ask where the tree with a flock beneath it is.',
				choices: [1853, 1849, 1854],
				gloss: [
					'where is the tree with a flock beneath it?',
					'where is the horse with a young woman on it?',
					'where is the woman with her daughter before her?',
				],
			},
			{
				place: 'Home',
				scene:
					'In the reading from 1 Kings 22, the king asks the prophets a question. Introduce their group reply with “and they said.”',
				choices: [510, 509, 472],
				gloss: ['and they said', 'and I said', 'and he spoke'],
			},
		],
	},
	{
		number: 36,
		title: 'The oil jar at Shiloh',
		focus:
			'Watch who placed the jar. שָׂם means he placed, שָׂמָה she placed and שָׂמוּ they placed.',
		steps: [
			{
				place: 'Market',
				scene:
					'Read the two items on the household order at Shiloh. Ask for fruit and oil.',
				choices: [1865, 1862, 1863],
				gloss: ['fruit and oil', 'bread and meat', 'bread and water'],
			},
			{
				place: 'Home',
				scene:
					'The storekeeper placed the first jar himself. Tell the family “he placed.”',
				choices: [534, 535, 536],
				gloss: ['he placed', 'she placed', 'they placed'],
			},
			{
				place: 'Home',
				scene:
					'His daughter set the second jar beside it. Change the report to “she placed.”',
				choices: [535, 533, 534],
				gloss: ['she placed', 'I placed', 'he placed'],
			},
			{
				place: 'Oven',
				scene:
					'The cook needs the jar for preparing bread. Ask specifically for oil.',
				choices: [525, 526, 196],
				gloss: ['oil', 'meat', 'water'],
			},
			{
				place: 'Home',
				scene:
					'In a separate reading about the altar, identify the line “wood on the altar.”',
				choices: [1880, 1878, 1871],
				gloss: ['wood on the altar', 'water on the altar', 'oil on the altar'],
			},
		],
	},
	{
		number: 37,
		title: 'An extra storage bay',
		focus:
			'Tell completed work from a plan. בָּנָה means he built, בָּנוּ they built and יִבְנֶה he will build.',
		steps: [
			{
				place: 'Market',
				scene:
					'The builder points to the finished wall at Bethlehem. Report that he built it.',
				choices: [545, 544, 546],
				gloss: ['he built', 'he will build', 'they built'],
			},
			{
				place: 'Home',
				scene: 'Two brothers finished the doorway together. Say “they built.”',
				choices: [546, 545, 543],
				gloss: ['they built', 'he built', 'he will be'],
			},
			{
				place: 'Field',
				scene:
					'The farmer offers space for another storage bay. Tell him the builder will build it next.',
				choices: [544, 545, 546],
				gloss: ['he will build', 'he built', 'they built'],
			},
			{
				place: 'Well',
				scene:
					'At the nearby pool the workers pause to observe the fish. Say “These fish are alive.”',
				choices: [1883, 1888, 1881],
				gloss: [
					'these fish are alive',
					'where is the live fish?',
					'he is a living man',
				],
			},
		],
	},
	{
		number: 38,
		title: 'Who came through the gate?',
		focus:
			'Follow a sequence of arrivals. One man came in וַיָּבֹא. Several people came in וַיָּבֹאוּ.',
		steps: [
			{
				place: 'Home',
				scene:
					'The first carrier enters the courtyard alone. Continue the account with “and he came.”',
				choices: [550, 553, 551],
				gloss: ['and he came', 'and they came', 'and he heard'],
			},
			{
				place: 'Well',
				scene:
					'He hears the water carrier calling from the well. Add “and he heard.”',
				choices: [551, 550, 555],
				gloss: ['and he heard', 'and he came', 'he will take'],
			},
			{
				place: 'Market',
				scene:
					'The other porters arrive together with more supplies. Say “and they came.”',
				choices: [553, 550, 551],
				gloss: ['and they came', 'and he came', 'and he heard'],
			},
			{
				place: 'Field',
				scene:
					'The path to the next field is clear. Tell all the porters to go.',
				choices: [554, 290, 291],
				gloss: ['go, to a group', 'go, to a man', 'go, to a woman'],
			},
		],
	},
	{
		number: 39,
		title: 'The timber account',
		focus:
			'Trace the source with מִמֶּנִּי and מִמֶּנָּה. In comparisons the same forms can mean “than me” and “than her.”',
		steps: [
			{
				place: 'Market',
				scene:
					'The carpenter asks who supplied the wooden pegs. You brought them. Reply “from me.”',
				choices: [567, 568, 569],
				gloss: ['from me', 'from her', 'from you, to a man'],
			},
			{
				place: 'Home',
				scene:
					'A woman made the bindings. Point her out and say they came “from her.”',
				choices: [568, 567, 566],
				gloss: ['from her', 'from me', 'from him'],
			},
			{
				place: 'Field',
				scene:
					'Two brothers offer to carry timber. Point to the taller one and say “He is bigger than him.”',
				choices: [1896, 1898, 1897],
				gloss: [
					'he is bigger than him',
					'he is smaller than him',
					'he is more handsome than him',
				],
			},
			{
				place: 'Market',
				scene:
					'A traveler tells of Huram, king of Tyre. Find Tyre on the coastal part of his map.',
				choices: [1677, 1678, 1675],
				gloss: ['Tyre', 'Lebanon', 'Jerusalem'],
			},
			{
				place: 'Home',
				scene:
					'The account continues with the source of cedar timber. Mark Lebanon on the map.',
				choices: [1678, 1677, 470],
				gloss: ['Lebanon', 'Tyre', 'Bethlehem'],
			},
		],
	},
	{
		number: 40,
		title: 'Creatures in the ark',
		focus:
			'Sort the creatures in the account of Noah. Compare בְּהֵמָה for livestock with רֶמֶשׂ for creeping things.',
		steps: [
			{
				place: 'Home',
				scene:
					'The family begins the account of the flood. Name the vessel Noah built.',
				choices: [578, 583, 579],
				gloss: ['ark', 'Noah', 'names'],
			},
			{
				place: 'Flock',
				scene:
					'A cow and a sheep stand at the pen. Choose the category for livestock.',
				choices: [576, 577, 582],
				gloss: ['livestock', 'creeping thing', 'humankind'],
			},
			{
				place: 'Field',
				scene:
					'A small creature crawls across the soil. Choose the full description “creeping thing of the ground.”',
				choices: [1725, 1722, 1727],
				gloss: [
					'creeping thing of the ground',
					'wild animal of the field',
					'human beings',
				],
			},
			{
				place: 'Home',
				scene:
					'A child points to the wild animals in the story. Read out “animal of the field.”',
				choices: [1722, 1725, 1726],
				gloss: [
					'animal of the field',
					'creeping thing of the ground',
					'a human being',
				],
			},
		],
	},
	{
		number: 41,
		title: 'Pictures in woven wool',
		focus:
			'Compare shapes with כְּ־ meaning “like.” In כַּאֲשֶׁר דִּבֶּר־לוֹ, the ending of לוֹ means “to him.”',
		steps: [
			{
				place: 'Market',
				scene:
					'The weaver describes a pattern where a stone resembles a bird. Choose “The stone is like a bird.”',
				choices: [1932, 1931, 1930],
				gloss: [
					'the stone is like a bird',
					'the stone is like a nose',
					'the tree is like a fish',
				],
			},
			{
				place: 'Home',
				scene:
					'A silver thread winds through the cloth. Repeat the comparison “The silver is like a river.”',
				choices: [1942, 1948, 1949],
				gloss: [
					'the silver is like a river',
					'the fruit is like eyes',
					'the fruit is like a tree',
				],
			},
			{
				place: 'Market',
				scene:
					'The apprentice followed the pattern just as the weaver asked. Which word introduces “just as”?',
				choices: [585, 586, 584],
				gloss: ['just as', 'and he made', 'straight'],
			},
			{
				place: 'Home',
				scene:
					'In the account of wisdom given to Solomon, choose the title meaning “lord” or “master.”',
				choices: [1681, 75, 473],
				gloss: ['lord or master', 'king', 'prophet'],
			},
		],
	},
	{
		number: 42,
		title: 'The delivery week',
		focus:
			'Count the days from רִאשׁוֹן to שְׁבִיעִי. Distinguish בֹּקֶר, morning, from עֶרֶב, evening.',
		steps: [
			{
				place: 'Field',
				scene:
					'The grain is ready at the very start of the week. Label that day “first.”',
				choices: [589, 590, 591],
				gloss: ['first', 'second', 'third'],
			},
			{
				place: 'Well',
				scene:
					'The first carrier describes the hills at sunrise. Repeat “morning light on the mountains.”',
				choices: [1963, 1964, 1966],
				gloss: [
					'morning light on the mountains',
					'light beneath the surface of the water',
					'the moon in the evening',
				],
			},
			{
				place: 'Market',
				scene:
					'The last delivery before the day of rest is due on the sixth day. Name its position.',
				choices: [594, 593, 595],
				gloss: ['sixth', 'fifth', 'seventh'],
			},
			{
				place: 'Home',
				scene:
					'The family watches the moon appear after the deliveries. Describe “the moon in the evening.”',
				choices: [1966, 1958, 1959],
				gloss: [
					'the moon in the evening',
					'a city in the evening',
					'the sea in the evening',
				],
			},
			{
				place: 'Home',
				scene:
					'The family gathers for rest. Complete the sequence after the sixth day.',
				choices: [595, 594, 592],
				gloss: ['seventh', 'sixth', 'fourth'],
			},
		],
	},
	{
		number: 43,
		title: 'A day of rest',
		focus:
			'Read the creation account. Notice the difference between שַׁבָּת, Sabbath, and שָׁבַת, he rested.',
		steps: [
			{
				place: 'Home',
				scene:
					'The family reads the opening of Genesis. Which word tells what God did when he created the heavens and earth?',
				choices: [609, 610, 613],
				gloss: ['he created', 'he rested', 'he blessed'],
			},
			{
				place: 'Well',
				scene:
					'Beside the still water, recall the creation scene where land appears. Name the dry land.',
				choices: [604, 603, 196],
				gloss: ['dry land', 'the deep', 'water'],
			},
			{
				place: 'Home',
				scene:
					'At the close of the account, the storyteller says “his work.” Choose the word that includes “his.”',
				choices: [607, 605, 606],
				gloss: ['his work', 'work', 'Sabbath'],
			},
			{
				place: 'Home',
				scene:
					'Finish the seventh day scene with the action “he rested.” Look closely at the vowel marks.',
				choices: [610, 606, 612],
				gloss: ['he rested', 'Sabbath', 'she rested'],
			},
			{
				place: 'Home',
				scene: 'Now name the day of rest itself.',
				choices: [606, 610, 605],
				gloss: ['Sabbath', 'he rested', 'work'],
			},
		],
	},
	{
		number: 44,
		title: 'South to Hebron',
		focus:
			'Give a command to one man with צֵא or one woman with צְאִי. Compare שָׂא, lift, with נָשָׂא, he lifted.',
		steps: [
			{
				place: 'Market',
				scene:
					'A male helper is ready for the road to Hebron. Tell him to go out.',
				choices: [618, 619, 620],
				gloss: ['go out, to a man', 'go out, to a woman', 'lift, to a man'],
			},
			{
				place: 'Home',
				scene:
					'A woman is joining the travelers. Address her alone and say “Go out!”',
				choices: [619, 618, 625],
				gloss: ['go out, to a woman', 'go out, to a man', 'she went out'],
			},
			{
				place: 'Field',
				scene:
					'At the harvest, tell the man beside the empty basket to lift it.',
				choices: [620, 623, 624],
				gloss: ['lift, to a man', 'he lifted', 'I lifted'],
			},
			{
				place: 'Field',
				scene:
					'Two helpers now lift the full basket together. Report “they lifted.”',
				choices: [628, 627, 626],
				gloss: ['they lifted', 'they went out', 'she lifted'],
			},
			{
				place: 'Flock',
				scene:
					'In the Genesis 22 reading near the flock, Abraham lifted his eyes. Which animal did he see caught by its horns?',
				choices: [1682, 18, 17],
				gloss: ['ram', 'goat', 'horse'],
			},
		],
	},
]
