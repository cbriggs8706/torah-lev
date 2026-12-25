import type { LessonSpec } from './curriculum'

export const later: LessonSpec[] = [
	{
		number: 11,
		title: 'Whose herd is this?',
		focus:
			'Link two nouns to name an owner or a place. Listen for the change from בַּיִת to בֵּית before a name.',
		steps: [
			{
				place: 'Flock',
				scene: 'A cow has wandered into the pen. Tell Eli it is Joseph’s cow.',
				choices: [3325, 3326, 3335],
				gloss: ['Joseph’s cow', 'Joseph’s horses', 'the face of a cow'],
			},
			{
				place: 'Home',
				scene:
					'Read the delivery address aloud for the baker. She needs the house of Joseph.',
				choices: [3327, 3339, 3328],
				gloss: [
					'the house of Joseph',
					'the house of David',
					'the houses of David',
				],
			},
			{
				place: 'Market',
				scene:
					'A traveler asks which hills lie beyond the stalls. Name the mountains of Judah.',
				choices: [3329, 3331, 3330],
				gloss: [
					'the mountains of Judah',
					'the tents of Abraham',
					'the men of Israel',
				],
			},
			{
				place: 'Oven',
				scene: 'Set aside bread for the sons of Jacob. Mark their basket.',
				choices: [3342, 3333, 3343],
				gloss: [
					'the sons of Jacob',
					'the daughters of Jacob',
					'the wives of Jacob',
				],
			},
			{
				place: 'Well',
				scene:
					'Open the village story scroll. Find the phrase naming Abraham’s tents.',
				choices: [3331, 3337, 3328],
				gloss: [
					'the tents of Abraham',
					'the hand of Abram',
					'the houses of David',
				],
			},
		],
	},
	{
		number: 12,
		title: 'Count the caravan',
		focus:
			'Count from one to five. One follows the animal. For two, listen for שְׁתֵּי before cows and שְׁנֵי before horses.',
		steps: [
			{
				place: 'Market',
				scene:
					'A buyer leads away a single horse. Record one horse on the tally.',
				choices: [3349, 3348, 3353],
				gloss: ['one horse', 'one cow', 'two horses'],
			},
			{
				place: 'Flock',
				scene:
					'Two cows need shade. Tell the shepherd how many to bring inside.',
				choices: [3352, 3353, 3350],
				gloss: ['two cows', 'two horses', 'three cows'],
			},
			{
				place: 'Field',
				scene:
					'Three horses are grazing among the stubble. Report three horses in the field.',
				choices: [3361, 3355, 3368],
				gloss: [
					'three horses in the field',
					'four cows in the field',
					'two trees in the field',
				],
			},
			{
				place: 'Well',
				scene: 'Four women arrive with one jar each. Announce both totals.',
				choices: [3357, 3356, 3359],
				gloss: [
					'four women and four jars',
					'four men on four camels',
					'one jar and one tent in the desert',
				],
			},
			{
				place: 'Market',
				scene:
					'Five horses are ready for the journey. Tell the caravan leader the final count.',
				choices: [3345, 3344, 3347],
				gloss: ['five horses', 'five cows', 'four horses'],
			},
		],
	},
	{
		number: 13,
		title: 'The potter’s letter stamps',
		focus:
			'Learn lamed and the two shapes of nun. A nun at the end of a word takes the form ן.',
		steps: [
			{
				place: 'Well',
				scene: 'Miriam is stamping a jar. Hand her the lamed stamp.',
				choices: [185, 186, 187],
				gloss: ['lamed', 'nun', 'final nun'],
			},
			{
				place: 'Market',
				scene:
					'A trader needs a stamp for the start of a name. Pick the ordinary nun.',
				choices: [186, 187, 185],
				gloss: ['nun', 'final nun', 'lamed'],
			},
			{
				place: 'Home',
				scene:
					'Finish the name Benjamin on the household seal. Choose final nun.',
				choices: [187, 186, 185],
				gloss: ['final nun', 'nun', 'lamed'],
			},
		],
	},
	{
		number: 14,
		title: 'An empty jar at dusk',
		focus:
			'Use יֵשׁ to say something is present and אֵין to say it is absent. Listen for the vessel or place.',
		steps: [
			{
				place: 'Well',
				scene: 'Miriam tips the jar. Tell her there is no water in it.',
				choices: [3376, 3381, 3375],
				gloss: [
					'There is no water in the jar.',
					'There is water in the jar.',
					'There is no water in the cup.',
				],
			},
			{
				place: 'Well',
				scene:
					'The bucket comes up and you fill the jar. Say there is water in the jar now.',
				choices: [3381, 3376, 3380],
				gloss: [
					'There is water in the jar.',
					'There is no water in the jar.',
					'There is water in the cup.',
				],
			},
			{
				place: 'Oven',
				scene:
					'The baker pours a drink for a traveler. Tell him there is water in the cup.',
				choices: [3380, 3375, 3381],
				gloss: [
					'There is water in the cup.',
					'There is no water in the cup.',
					'There is water in the jar.',
				],
			},
			{
				place: 'Field',
				scene:
					'From the path you see a woman gathering grain. Say there is a woman in the field.',
				choices: [3382, 3377, 3373],
				gloss: [
					'There is a woman in the field.',
					'There is no young woman in front of the house.',
					'There are no houses in the desert.',
				],
			},
			{
				place: 'Home',
				scene:
					'Look up from the courtyard at night. Tell the family there is a moon in the sky.',
				choices: [3372, 3379, 1717],
				gloss: [
					'There is a moon in the sky.',
					'There is a sun in a cloud in the sky.',
					'birds of the sky',
				],
			},
		],
	},
	{
		number: 15,
		title: 'From the river to the market',
		focus:
			'Name flocks and waterways. Listen for רַב and רַבָּה with collective words for birds and fish.',
		steps: [
			{
				place: 'Flock',
				scene: 'Call the sheep and goats together. Name them as one flock.',
				choices: [215, 190, 3347],
				gloss: ['flock', 'fish as a group', 'four horses'],
			},
			{
				place: 'Field',
				scene:
					'A cloud of wings rises from the grain. Warn Amos about the many birds.',
				choices: [3383, 3384, 1717],
				gloss: ['many birds', 'many fish', 'birds of the sky'],
			},
			{
				place: 'Market',
				scene:
					'The fish seller has a full basket. Describe the catch as many fish.',
				choices: [3384, 3383, 1716],
				gloss: ['many fish', 'many birds', 'fish of the sea'],
			},
			{
				place: 'Well',
				scene:
					'A visitor asks about a crossing. Point out the Jordan River on the route map.',
				choices: [1674, 212, 217],
				gloss: ['the Jordan River', 'the Nile', 'the Salt Sea'],
			},
			{
				place: 'Home',
				scene:
					'The family traces the journey from Egypt. Name their destination, the land of Israel.',
				choices: [1743, 1742, 218],
				gloss: ['the land of Israel', 'the land of Egypt', 'the Sea of Reeds'],
			},
		],
	},
	{
		number: 16,
		title: 'Marks on the grain sacks',
		focus:
			'Recognize gimel and sin. Compare the dotted, undotted and final forms of kaf and pe.',
		steps: [
			{
				place: 'Market',
				scene: 'Mark the camel’s load with gimel, the opening letter of gamal.',
				choices: [220, 221, 222],
				gloss: ['gimel', 'sin', 'kaf'],
			},
			{
				place: 'Field',
				scene:
					'Amos asks for sin, the letter with a dot on the upper left, to mark the field.',
				choices: [221, 220, 226],
				gloss: ['sin', 'gimel', 'fe'],
			},
			{
				place: 'Well',
				scene: 'Start the word for jar, kad. Pick the dotted kaf.',
				choices: [222, 223, 224],
				gloss: ['kaf', 'khaf', 'final khaf'],
			},
			{
				place: 'Home',
				scene:
					'Complete the word for king, melekh, on the story tablet. Choose final khaf.',
				choices: [224, 223, 222],
				gloss: ['final khaf', 'khaf', 'kaf'],
			},
			{
				place: 'Flock',
				scene: 'Begin a label for the cow, parah. Pick pe with a dot inside.',
				choices: [225, 226, 227],
				gloss: ['pe', 'fe', 'final fe'],
			},
			{
				place: 'Oven',
				scene:
					'A loaf is reserved for Joseph. Choose the final fe that ends his name, Yosef.',
				choices: [227, 226, 225],
				gloss: ['final fe', 'fe', 'pe'],
			},
		],
	},
	{
		number: 17,
		title: 'Who has the supplies?',
		focus:
			'Pair יֵשׁ or אֵין with a form of לְ to say who has something. Notice the shift from לִי for me to לָנוּ for us.',
		steps: [
			{
				place: 'Well',
				scene:
					'Miriam needs a vessel. Offer help by saying you have a small jar.',
				choices: [3387, 3386, 3381],
				gloss: [
					'I have a small jar.',
					'I have eyes.',
					'There is water in the jar.',
				],
			},
			{
				place: 'Flock',
				scene: 'A woman arrives with her sheep. Tell Eli that she has a sheep.',
				choices: [3389, 3388, 3391],
				gloss: ['She has a sheep.', 'He has a camel.', 'They have two cows.'],
			},
			{
				place: 'Market',
				scene:
					'Speak for your household at the stall. Say that we have a fish and a donkey.',
				choices: [3392, 3393, 3394],
				gloss: [
					'We have a fish and a donkey.',
					'You have a donkey.',
					'You have a fish.',
				],
			},
			{
				place: 'Field',
				scene:
					'Two women arrive to graze their animals. Report that they have two cows.',
				choices: [3391, 3390, 3352],
				gloss: ['They have two cows.', 'They have a horse.', 'two cows'],
			},
			{
				place: 'Home',
				scene:
					'The children pretend to be bulls. Answer their riddle by saying you have no horns.',
				choices: [3385, 3395, 3386],
				gloss: ['I have no horns.', 'You have horns.', 'I have eyes.'],
			},
		],
	},
	{
		number: 18,
		title: 'A gathering of generations',
		focus:
			'Distinguish children and elders. Count groups and listen for the linked forms יַלְדֵי and זִקְנֵי before a name.',
		steps: [
			{
				place: 'Home',
				scene:
					'Two guests knock at the courtyard gate. Announce a boy and a girl.',
				choices: [3396, 3407, 3406],
				gloss: ['a boy and a girl', 'two girls', 'three boys'],
			},
			{
				place: 'Oven',
				scene:
					'Naomi needs to know who is waiting for bread. Tell her five small children.',
				choices: [3399, 3403, 3406],
				gloss: ['five small children', 'many children', 'three boys'],
			},
			{
				place: 'Market',
				scene: 'The meeting is about to begin. Call for the elders of Israel.',
				choices: [3398, 3397, 3330],
				gloss: [
					'the elders of Israel',
					'the children of Israel',
					'the men of Israel',
				],
			},
			{
				place: 'Flock',
				scene:
					'Eli checks who owns the sheep. Say that the girls have a sheep.',
				choices: [3401, 3389, 3391],
				gloss: [
					'The girls have a sheep.',
					'She has a sheep.',
					'They have two cows.',
				],
			},
			{
				place: 'Well',
				scene:
					'A neighbor is looking for a child. Tell her the little girl is in the house.',
				choices: [3402, 3404, 3400],
				gloss: [
					'The little girl is in the house.',
					'An old man is in front of the house.',
					'the woman’s daughter',
				],
			},
		],
	},
	{
		number: 19,
		title: 'Letters at the gate',
		focus:
			'Read zayin, ayin and tsadi. Compare the shape of tsadi inside a word with final tsadi.',
		steps: [
			{
				place: 'Home',
				scene:
					'The elders are gathering. Pick zayin, the opening letter of zekenim, for their sign.',
				choices: [257, 258, 259],
				gloss: ['zayin', 'ayin', 'tsadi'],
			},
			{
				place: 'Flock',
				scene: 'Begin the tag for a goat, ez. Hand Eli the ayin stamp.',
				choices: [258, 257, 260],
				gloss: ['ayin', 'zayin', 'final tsadi'],
			},
			{
				place: 'Market',
				scene:
					'Mark the flock for sale. Choose ordinary tsadi for the start of tson.',
				choices: [259, 260, 258],
				gloss: ['tsadi', 'final tsadi', 'ayin'],
			},
			{
				place: 'Field',
				scene:
					'Finish the word eretz, land, on the boundary stone. Choose final tsadi.',
				choices: [260, 259, 257],
				gloss: ['final tsadi', 'tsadi', 'zayin'],
			},
		],
	},
	{
		number: 20,
		title: 'Find the missing travelers',
		focus:
			'Ask where someone or something is with אַיֵּה. Add אֲשֶׁר and a clue to specify exactly which one you mean.',
		steps: [
			{
				place: 'Home',
				scene:
					'A visitor needs a seat. Tell him the chair is in front of the house.',
				choices: [3422, 3423, 3425],
				gloss: [
					'The chair is in front of the house.',
					'The dog is under the chair.',
					'The man is beside the chair.',
				],
			},
			{
				place: 'Market',
				scene: 'The caravan is late. Ask where the donkey on the road is.',
				choices: [3427, 3429, 3409],
				gloss: [
					'Where is the donkey that is on the road?',
					'Where is the flock that is in the desert?',
					'The donkey is in the water.',
				],
			},
			{
				place: 'Flock',
				scene:
					'Eli has several flocks. Ask about the one that is in the desert.',
				choices: [3429, 3427, 3416],
				gloss: [
					'Where is the flock that is in the desert?',
					'Where is the donkey that is on the road?',
					'The tents are in the desert.',
				],
			},
			{
				place: 'Well',
				scene:
					'The water carriers need a guide. Ask where the girl on the riverbank is.',
				choices: [3430, 3435, 3433],
				gloss: [
					'Where is the girl who is on the riverbank?',
					'Where is the woman who is on a horse?',
					'Where is the man who is in the house?',
				],
			},
			{
				place: 'Field',
				scene:
					'A rider has news from the caravan. Ask where the woman on a horse is.',
				choices: [3435, 3430, 3427],
				gloss: [
					'Where is the woman who is on a horse?',
					'Where is the girl who is on the riverbank?',
					'Where is the donkey that is on the road?',
				],
			},
			{
				place: 'Oven',
				scene: 'The last loaf is ready. Ask where the man inside the house is.',
				choices: [3433, 3432, 3425],
				gloss: [
					'Where is the man who is in the house?',
					'Where is the king who is old?',
					'The man is beside the chair.',
				],
			},
		],
	},
]
