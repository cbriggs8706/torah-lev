import type { LessonSpec } from './curriculum'

export const south: LessonSpec[] = [
	{
		number: 21,
		title: 'The road down to Jericho',
		focus: 'Tell who went away and who came toward you. Compare הָלַךְ with בָּא.',
		steps: [
			{
				place: 'Home',
				scene:
					'The gatekeeper asks which carrier left Bethlehem first. Tell him the man went.',
				choices: [3440, 3439, 3438],
				gloss: [
					'the man went',
					'the girl came',
					'the camel walked in the wilderness',
				],
			},
			{
				place: 'Market',
				scene:
					'His sister followed. Finish the trader’s report about her with “she went.”',
				choices: [270, 269, 274],
				gloss: ['she went', 'he went', 'she came'],
			},
			{
				place: 'Field',
				scene:
					'The trail turns dry. Tell the guide the camel walked in the wilderness.',
				choices: [3438, 3440, 3442],
				gloss: [
					'the camel walked in the wilderness',
					'the man went',
					'the woman came to the seashore',
				],
			},
			{
				place: 'Well',
				scene: 'At Jericho’s spring, tell the waiting family the girl arrived.',
				choices: [3439, 3440, 3442],
				gloss: [
					'the girl came',
					'the man went',
					'the woman came to the seashore',
				],
			},
		],
	},
	{
		number: 22,
		title: 'Salt from the shore',
		focus:
			'Send someone out or call them back. Match לֵךְ and לְכִי to the person you address.',
		steps: [
			{
				place: 'Well',
				scene:
					'A young woman has filled her water jar for the walk to the Salt Sea. Tell her “Go!”',
				choices: [291, 290, 293],
				gloss: ['go, to a woman', 'go, to a man', 'come, to a woman'],
			},
			{
				place: 'Market',
				scene: 'A man has the sacks you need. Call him over with “Come!”',
				choices: [292, 293, 290],
				gloss: ['come, to a man', 'come, to a woman', 'go, to a man'],
			},
			{
				place: 'Home',
				scene:
					'The carrier asks who greeted him at the camp. Reply “I said hello.”',
				choices: [3449, 3446, 3450],
				gloss: [
					'I said hello',
					'Abram said hello',
					'the small woman said hello',
				],
			},
			{
				place: 'Market',
				scene:
					'At the shore, ask for the mineral that will help preserve the catch from the lake. Name salt.',
				choices: [283, 284, 196],
				gloss: ['salt', 'Sea of Kinneret', 'water'],
			},
		],
	},
	{
		number: 23,
		title: 'The missing sack',
		focus:
			'Listen for whose hand, head or nose is meant. Compare יָדוֹ with יָדָהּ.',
		steps: [
			{
				place: 'Market',
				scene:
					'The seller remembers the carrier rubbing dust from her nose. Which words mean “her nose”?',
				choices: [299, 300, 301],
				gloss: ['her nose', 'his nose', 'my nose'],
			},
			{
				place: 'Well',
				scene:
					'A young woman carries a water jar. Tell the guide it rests on her head by naming “her head.”',
				choices: [326, 324, 327],
				gloss: ['her head', 'his head', 'my head'],
			},
			{
				place: 'Field',
				scene:
					'The young woman points inland. Describe the girl in the field with a staff in her hand.',
				choices: [3460, 3461, 3467],
				gloss: [
					'the girl is in the field with a staff in her hand',
					'the man is among the flock with a staff in his hand',
					'she is a young woman with a jar on her head',
				],
			},
			{
				place: 'Flock',
				scene:
					'You spot the missing sack by a shepherd. Tell the seller the man is among the flock with a staff in his hand.',
				choices: [3461, 3462, 3460],
				gloss: [
					'the man is among the flock with a staff in his hand',
					'the man walked in the hills with a staff in his hand',
					'the girl is in the field with a staff in her hand',
				],
			},
		],
	},
	{
		number: 24,
		title: 'The basket maker’s family',
		focus:
			'Follow family relationships and review how endings show ownership. Compare אָחִיו with אָחִיהָ.',
		steps: [
			{
				place: 'Market',
				scene:
					'A basket maker in Jericho has set aside a salt order. Tell the carrier “her brother” will collect it.',
				choices: [340, 339, 337],
				gloss: ['her brother', 'his brother', 'her father'],
			},
			{
				place: 'Well',
				scene:
					'Two families wait by the spring. Point out the young woman and her brother to the carrier.',
				choices: [3479, 3478, 3469],
				gloss: [
					'a young woman and her brother',
					'a young man and his mother',
					'a boy and his brother',
				],
			},
			{
				place: 'Home',
				scene:
					'A second parcel belongs to two girls and their mother. Choose their household.',
				choices: [3474, 3470, 3472],
				gloss: [
					'two girls and their mother',
					'children and their father',
					'a man and his son',
				],
			},
			{
				place: 'Flock',
				scene:
					'The last load is for two men traveling with their own flock. Identify them for the weaver before collecting your palm basket.',
				choices: [3475, 3472, 3470],
				gloss: [
					'two men and their flock',
					'a man and his son',
					'children and their father',
				],
			},
		],
	},
	{
		number: 25,
		title: 'Sounds at the gate',
		focus:
			'Report what you heard with שָׁמַעְתִּי. Name a sound with קוֹל and its source.',
		steps: [
			{
				place: 'Field',
				scene:
					'Back in Bethlehem, someone calls from beyond the barley. Tell the farmer “I heard a voice.”',
				choices: [3489, 3481, 3485],
				gloss: ['I heard a voice', 'Abram heard a voice', 'Beth heard'],
			},
			{
				place: 'Well',
				scene:
					'A traveler is approaching on foot. Identify the sound of footsteps.',
				choices: [3515, 3514, 3517],
				gloss: ['footsteps', 'a donkey’s sound', 'a horse’s sound'],
			},
			{
				place: 'Flock',
				scene:
					'A child hears bleating from behind the wall. Tell her it is the sound of the flock.',
				choices: [3516, 3512, 3513],
				gloss: [
					'the sound of the flock',
					'the sound of cattle',
					'the sound of a dog',
				],
			},
			{
				place: 'Market',
				scene:
					'The lookout raises a ram’s horn as the salt train comes in. Name the sound of the shofar.',
				choices: [3518, 3522, 3519],
				gloss: ['the sound of a shofar', 'a child’s voice', 'a woman’s voice'],
			},
		],
	},
	{
		number: 26,
		title: 'Choosing a pack animal',
		focus:
			'Match יָפֶה or יָפָה to what you describe. Use מַרְאֶה to talk about appearance.',
		steps: [
			{
				place: 'Home',
				scene:
					'The potter shows you a cup for the lake journey. Praise it as beautiful. The word for cup is feminine.',
				choices: [359, 358, 369],
				gloss: ['beautiful, feminine', 'beautiful, masculine', 'appearance'],
			},
			{
				place: 'Market',
				scene:
					'A trader offers a fine jar. Describe it as beautiful using the masculine form that goes with כַּד.',
				choices: [358, 359, 362],
				gloss: ['beautiful, masculine', 'beautiful, feminine', 'now'],
			},
			{
				place: 'Flock',
				scene:
					'The herder points out his best cattle. Describe them as fine-looking cows.',
				choices: [3496, 3509, 3494],
				gloss: [
					'fine-looking cows',
					'poor-looking cows',
					'this camel looks good',
				],
			},
			{
				place: 'Well',
				scene:
					'The camel kneels beside your supplies. Tell the carrier this camel looks good for the road.',
				choices: [3494, 3508, 3496],
				gloss: [
					'this camel looks good',
					'this camel looks bad',
					'fine-looking cows',
				],
			},
		],
	},
	{
		number: 27,
		title: 'Salt for the catch',
		focus:
			'Distinguish giving from taking. Compare נָתַתִּי and לָקַחְתִּי with the forms for “we.”',
		steps: [
			{
				place: 'Market',
				scene:
					'At Kinneret, you seek the trader who arranged the exchange. Ask where the woman who gave the man salt is.',
				choices: [1828, 1827, 1830],
				gloss: [
					'where is the woman who gave the man salt?',
					'where is the woman who gave a cup of water?',
					'where is the woman who took bread?',
				],
			},
			{
				place: 'Well',
				scene:
					'The fisher asks about the one measure of salt. Start your reply with “I gave.”',
				choices: [384, 383, 386],
				gloss: ['I gave', 'I took', 'we gave'],
			},
			{
				place: 'Market',
				scene:
					'Two fish go into your basket in exchange. Describe your side of the exchange with “I took.”',
				choices: [383, 384, 385],
				gloss: ['I took', 'I gave', 'we took'],
			},
			{
				place: 'Oven',
				scene:
					'Before the journey home, find the baker. Ask where the man who gave the woman bread is.',
				choices: [1818, 1819, 1821],
				gloss: [
					'where is the man who gave the woman bread?',
					'where is the man who gave the woman a stone?',
					'where is the man who took silver?',
				],
			},
			{
				place: 'Home',
				scene:
					'At the landing with your companion, report your arrival together. Say “We came.”',
				choices: [387, 410, 390],
				gloss: ['we came', 'they came', 'we went'],
			},
		],
	},
	{
		number: 28,
		title: 'Wool at Beersheba',
		focus:
			'Distinguish רֹעֶה, רֹעָה and רֹעִים. Follow the speaker when a new voice joins the story.',
		steps: [
			{
				place: 'Well',
				scene:
					'At Beersheba, ask for the woman who tends the sheep. Name her occupation.',
				choices: [419, 418, 420],
				gloss: ['a shepherdess', 'a shepherd', 'shepherds'],
			},
			{
				place: 'Field',
				scene:
					'She tells you to follow the trail. Begin recounting her words with “and she said.”',
				choices: [413, 282, 289],
				gloss: ['and she said', 'and he said', 'she said'],
			},
			{
				place: 'Flock',
				scene:
					'Several men are sorting fleeces at the pen. Name these shepherds as a group.',
				choices: [420, 418, 415],
				gloss: ['shepherds', 'one shepherd', 'priests'],
			},
			{
				place: 'Market',
				scene:
					'A gust scatters loose wool. Name the wind so the workers know why to cover the bundles.',
				choices: [417, 416, 297],
				gloss: ['wind', 'fire', 'a staff'],
			},
			{
				place: 'Home',
				scene:
					'Back home the family asks who tied the bundle. Name the one male shepherd who helped you.',
				choices: [418, 419, 420],
				gloss: ['a shepherd', 'a shepherdess', 'shepherds'],
			},
		],
	},
	{
		number: 29,
		title: 'The ridge road',
		focus:
			'Read the names of places along the way. Use עַד to say how far a journey goes.',
		steps: [
			{
				place: 'Home',
				scene:
					'In Bethlehem, check the order before taking the wool north. Read the name Bethel.',
				choices: [431, 432, 1675],
				gloss: ['Bethel', 'Jericho', 'Jerusalem'],
			},
			{
				place: 'Field',
				scene:
					'At a fork in the road, point out the turn you took on your earlier trip to Jericho. Name that city.',
				choices: [432, 431, 1674],
				gloss: ['Jericho', 'Bethel', 'the Jordan'],
			},
			{
				place: 'Market',
				scene:
					'The porter wants to know how far to carry the wool. Which word means “as far as” before Bethel?',
				choices: [426, 427, 428],
				gloss: ['as far as', 'with', 'from above'],
			},
			{
				place: 'Well',
				scene:
					'A traveler asks about the river east of the hills. Identify the Jordan for him.',
				choices: [1674, 1675, 284],
				gloss: ['the Jordan', 'Jerusalem', 'Sea of Kinneret'],
			},
		],
	},
	{
		number: 30,
		title: 'Who leads the caravan?',
		focus:
			'Switch between “before” and “behind” as speakers change. Notice endings for paired body parts.',
		steps: [
			{
				place: 'Market',
				scene:
					'At Bethel the guide puts the first donkey ahead of herself. Which words mean “in front of me”?',
				choices: [437, 440, 439],
				gloss: ['in front of me', 'behind me', 'in front of him'],
			},
			{
				place: 'Field',
				scene: 'You follow a woman carrying wool. Tell her “I am behind you.”',
				choices: [1840, 1839, 1837],
				gloss: [
					'I am behind you, to a woman',
					'I am behind you, to a man',
					'I am in front of you, to a woman',
				],
			},
			{
				place: 'Flock',
				scene: 'A shepherd walks at the back. Tell him “I am in front of you.”',
				choices: [1838, 1837, 1839],
				gloss: [
					'I am in front of you, to a man',
					'I am in front of you, to a woman',
					'I am behind you, to a man',
				],
			},
			{
				place: 'Well',
				scene:
					'Dust has blown into the eyes of the whole party. Ask for water to wash “our eyes.”',
				choices: [435, 319, 436],
				gloss: ['our eyes', 'my eye', 'my palms'],
			},
		],
	},
	{
		number: 31,
		title: 'Supplies for Shiloh',
		focus:
			'Count six through ten. Notice how the form of eight changes between cups and horses.',
		steps: [
			{
				place: 'Oven',
				scene:
					'In Shiloh, the cook asks for one egg per person for seven guests. Request the whole order.',
				choices: [1764, 1771, 1762],
				gloss: ['seven eggs', 'six eggs', 'seven cows'],
			},
			{
				place: 'Well',
				scene:
					'Another guest arrives. Ask for eight cups so everyone can drink.',
				choices: [1751, 1770, 1750],
				gloss: ['eight cups', 'six cups', 'eight cows'],
			},
			{
				place: 'Flock',
				scene:
					'Count the horses at the trough and tell the keeper there are eight.',
				choices: [1752, 1765, 1758],
				gloss: ['eight horses', 'seven horses', 'nine horses'],
			},
			{
				place: 'Field',
				scene:
					'The farmer had ten cows. One is still by the spring. Report the nine cows in the field.',
				choices: [1756, 1775, 1750],
				gloss: ['nine cows', 'ten cows', 'eight cows'],
			},
			{
				place: 'Market',
				scene:
					'Six camels already carry wool. Four more arrive. Tell the merchant the new total.',
				choices: [1774, 1761, 1777],
				gloss: ['ten camels', 'seven camels', 'ten horses'],
			},
		],
	},
	{
		number: 32,
		title: 'News for the traders',
		focus:
			'Retell what happened. Listen for who rose, read or spoke and whether the speaker was alone.',
		steps: [
			{
				place: 'Home',
				scene:
					'A young messenger rises to bring news of the next stop. Report “The young woman stood up.”',
				choices: [1802, 1803, 1793],
				gloss: [
					'the young woman rose',
					'the young woman sat down',
					'the men rose',
				],
			},
			{
				place: 'Market',
				scene:
					'She hands a scroll to a man. Tell the waiting traders the man read from the scroll.',
				choices: [1788, 1782, 1791],
				gloss: [
					'the man read from the scroll',
					'the boy read from the scroll',
					'the man spoke',
				],
			},
			{
				place: 'Well',
				scene:
					'The elders discuss the news. Tell the carriers “The elders spoke.”',
				choices: [1792, 1800, 1791],
				gloss: ['the elders spoke', 'the women spoke', 'the man spoke'],
			},
			{
				place: 'Field',
				scene:
					'The signal to leave reaches you and your companions. Report “We rose from the ground.”',
				choices: [1798, 1784, 1786],
				gloss: [
					'we rose from the ground',
					'I rose from the ground',
					'I sat on the ground',
				],
			},
		],
	},
]
