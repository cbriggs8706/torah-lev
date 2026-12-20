import type { LessonSpec } from './curriculum'

export const early: LessonSpec[] = [
	{
		number: 1,
		title: 'The open gate',
		focus: 'Name the animals and describe their size.',
		steps: [
			{
				place: 'Flock',
				scene:
					'The pen stands open. Tell the shepherd a sheep is missing by naming the animal.',
				choices: [16, 18, 17],
				gloss: ['a sheep', 'a goat', 'a horse'],
			},
			{
				place: 'Well',
				scene:
					'An animal is drinking from the trough. Call out “a small goat.”',
				choices: [2086, 2078, 2082],
				gloss: ['a small goat', 'a big goat', 'a small sheep'],
			},
			{
				place: 'Field',
				scene:
					'Hoofprints lead into the barley. Tell the farmer you spotted a big horse.',
				choices: [2075, 2083, 2077],
				gloss: ['a big horse', 'a small horse', 'a big donkey'],
			},
			{
				place: 'Market',
				scene: 'A trader offers a ride back. Ask for a big donkey.',
				choices: [2077, 2085, 2075],
				gloss: ['a big donkey', 'a small donkey', 'a big horse'],
			},
			{
				place: 'Flock',
				scene:
					'You found the missing animal! Describe it to the shepherd as a small sheep.',
				choices: [2082, 2074, 2086],
				gloss: ['a small sheep', 'a big sheep', 'a small goat'],
			},
		],
	},
	{
		number: 2,
		title: 'A caravan at the well',
		focus: 'Distinguish one animal from many and match plural descriptions.',
		steps: [
			{
				place: 'Market',
				scene:
					'The trader needs a whole caravan. Ask for camels in the plural.',
				choices: [29, 24, 32],
				gloss: ['camels', 'a camel', 'donkeys'],
			},
			{
				place: 'Well',
				scene:
					'Choose the group that gets the low trough first. Look for small camels.',
				choices: [2219, 2218, 2216],
				gloss: ['small camels', 'small donkeys', 'small horses'],
			},
			{
				place: 'Field',
				scene: 'The grain sacks are heavy. Call for the team of big donkeys.',
				choices: [2206, 2077, 2218],
				gloss: ['big donkeys', 'a big donkey', 'small donkeys'],
			},
			{
				place: 'Flock',
				scene: 'Reserve the narrow pen for very small sheep.',
				choices: [2215, 2203, 2082],
				gloss: ['very small sheep', 'big sheep', 'a small sheep'],
			},
			{
				place: 'Home',
				scene:
					'The last animals have reached your yard. Report a group of big goats.',
				choices: [2208, 2220, 2078],
				gloss: ['big goats', 'small goats', 'a big goat'],
			},
		],
	},
	{
		number: 3,
		title: 'Guests at dusk',
		focus: 'Join people, animals and objects with “and.”',
		steps: [
			{
				place: 'Market',
				scene:
					'Guests are coming for supper. Ask the potter for cups in the plural.',
				choices: [48, 47, 42],
				gloss: ['cups', 'a cup', 'tents'],
			},
			{
				place: 'Well',
				scene:
					'Your guests have sent someone for water. Name the pair you see, a young woman and a cup.',
				choices: [3242, 2462, 2582],
				gloss: [
					'a young woman and a cup',
					'a young woman and a goat',
					'a young woman and a horse',
				],
			},
			{
				place: 'Field',
				scene:
					'Watch for the last travelers on the path. Announce a young man and a donkey.',
				choices: [3143, 3113, 3202],
				gloss: [
					'a young man and a donkey',
					'a young man and a camel',
					'a man and a sheep',
				],
			},
			{
				place: 'Flock',
				scene:
					'Two stalls are ready. Name the animals in order, a small horse and a big horse.',
				choices: [3250, 3247, 3249],
				gloss: [
					'a small horse and a big horse',
					'a big cow and a small cow',
					'a small girl and a small horse',
				],
			},
			{
				place: 'Home',
				scene: 'Point out the guest setting up camp. Say “a woman and a tent.”',
				choices: [3181, 2872, 3242],
				gloss: [
					'a woman and a tent',
					'a man and a house',
					'a young woman and a cup',
				],
			},
		],
	},
	{
		number: 4,
		title: 'Sharing the work',
		focus: 'Choose pronouns for the speaker, the listener and other workers.',
		steps: [
			{
				place: 'Oven',
				scene: 'The baker asks who lit the fire. You did it alone. Answer “I.”',
				choices: [55, 56, 61],
				gloss: ['I', 'we', 'he'],
			},
			{
				place: 'Field',
				scene:
					'You and your sister volunteer together for the harvest. Speak for both of you with “we.”',
				choices: [56, 55, 64],
				gloss: ['we', 'I', 'they (feminine)'],
			},
			{
				place: 'Well',
				scene:
					'Ask one woman to hold the rope. Choose the word for “you” when speaking to her.',
				choices: [57, 58, 60],
				gloss: ['you (one woman)', 'you (one man)', 'you (several women)'],
			},
			{
				place: 'Market',
				scene: 'Two men are unloading baskets. Address both men with “you.”',
				choices: [59, 58, 63],
				gloss: ['you (several men)', 'you (one man)', 'they (masculine)'],
			},
			{
				place: 'Flock',
				scene:
					'Two women have found the sheep. Tell the shepherd about them using “they.”',
				choices: [64, 60, 62],
				gloss: ['they (feminine)', 'you (several women)', 'she'],
			},
		],
	},
	{
		number: 5,
		title: 'A family gathering',
		focus: 'Introduce relatives, use names and describe family groups.',
		steps: [
			{
				place: 'Market',
				scene: 'Introduce yourself to the cloth seller. Begin with “my name.”',
				choices: [81, 82, 83],
				gloss: ['my name', 'his name', 'her name'],
			},
			{
				place: 'Well',
				scene:
					'Your brother hands you the rope. Introduce him as “my brother.”',
				choices: [78, 69, 77],
				gloss: ['my brother', 'a brother', 'my father'],
			},
			{
				place: 'Field',
				scene:
					'Two relatives arrive to gather grain. Announce a father and daughter.',
				choices: [3252, 3253, 3256],
				gloss: [
					'a father and daughter',
					'a father and son',
					'a mother and daughter',
				],
			},
			{
				place: 'Oven',
				scene:
					'Set aside bread for three guests. Name a mother, son and daughter in that order.',
				choices: [3257, 3254, 3258],
				gloss: [
					'a mother, son and daughter',
					'a father, son and daughter',
					'a mother and son',
				],
			},
			{
				place: 'Home',
				scene:
					'The last two guests are siblings. Welcome them by naming a brother and sister.',
				choices: [3251, 3255, 3253],
				gloss: [
					'a brother and sister',
					'a husband and wife',
					'a father and son',
				],
			},
		],
	},
	{
		number: 6,
		title: 'Along the hillside path',
		focus: 'Describe where people and animals are in relation to landmarks.',
		steps: [
			{
				place: 'Market',
				scene:
					'A traveler has lost his camel. Tell him the camel is on the road.',
				choices: [3261, 3264, 3287],
				gloss: [
					'the camel is on the road',
					'the cow is on the road',
					'the camels are in the wilderness',
				],
			},
			{
				place: 'Well',
				scene:
					'The cow has wandered off to rest. Tell the herder the cow is under the tree.',
				choices: [3265, 3263, 3266],
				gloss: [
					'the cow is under the tree',
					'the cow is on the mountain',
					'the donkey is under the tree',
				],
			},
			{
				place: 'Flock',
				scene:
					'Only one sheep is still grazing. Say that the sheep is in the field, using the singular.',
				choices: [3280, 3279, 3268],
				gloss: [
					'the sheep is in the field',
					'the sheep are in the field',
					'the horse is in the field',
				],
			},
			{
				place: 'Field',
				scene:
					'Help a traveler find his guide. Point out the man beside the horse.',
				choices: [3272, 3271, 3292],
				gloss: [
					'the man beside the horse',
					'the man behind the donkeys',
					'the woman in front of the horse',
				],
			},
			{
				place: 'Home',
				scene:
					'Show your guests the way home. Tell them the house is on the mountain.',
				choices: [3270, 3275, 3276],
				gloss: [
					'the house is on the mountain',
					'the man is on the house',
					'the man is on the mountain',
				],
			},
		],
	},
	{
		number: 7,
		title: 'The potter’s marks',
		focus: 'Recognize the letters on a set of clay seals.',
		steps: [
			{
				place: 'Market',
				scene:
					'The potter has three seals on his table. Pick Aleph for the first jar.',
				choices: [115, 118, 122],
				gloss: ['Aleph', 'Yod', 'He'],
			},
			{
				place: 'Well',
				scene:
					'The water jar belongs to the household with the Shin mark. Find Shin.',
				choices: [120, 119, 121],
				gloss: ['Shin', 'Tav', 'Vav'],
			},
			{
				place: 'Oven',
				scene:
					'The baker stamps a tiny Yod into each loaf. Find Yod on his seal.',
				choices: [118, 121, 120],
				gloss: ['Yod', 'Vav', 'Shin'],
			},
			{
				place: 'Flock',
				scene:
					'The shepherd uses Vav on her milk jars. Return the seal marked Vav.',
				choices: [121, 118, 115],
				gloss: ['Vav', 'Yod', 'Aleph'],
			},
			{
				place: 'Home',
				scene:
					'Your family marks its storage jars with Tav. Choose Tav for the lid.',
				choices: [119, 122, 115],
				gloss: ['Tav', 'He', 'Aleph'],
			},
		],
	},
	{
		number: 8,
		title: 'A morning of animal care',
		focus: 'Recognize paired body parts and name a part of an animal.',
		steps: [
			{
				place: 'Well',
				scene:
					'Wash both hands before tending the animals. Choose “two hands.”',
				choices: [128, 126, 137],
				gloss: ['two hands', 'a hand', 'two feet'],
			},
			{
				place: 'Flock',
				scene:
					'A halter has slipped. Name the part you need to check, a horse’s head.',
				choices: [3303, 3302, 3311],
				gloss: ['a horse’s head', 'a camel’s head', 'a horse’s nose'],
			},
			{
				place: 'Market',
				scene:
					'The pack animal has dust on its muzzle. Tell the trader you are cleaning a donkey’s nose.',
				choices: [3310, 3309, 3311],
				gloss: ['a donkey’s nose', 'a cow’s nose', 'a horse’s nose'],
			},
			{
				place: 'Field',
				scene: 'A camel is limping near the gate. Name a camel’s leg.',
				choices: [3308, 3298, 3302],
				gloss: ['a camel’s leg', 'a horse’s leg', 'a camel’s head'],
			},
			{
				place: 'Home',
				scene:
					'A lamb turns toward a sound. Show a child the word for both ears.',
				choices: [124, 123, 129],
				gloss: ['two ears', 'one ear', 'two eyes'],
			},
		],
	},
	{
		number: 9,
		title: 'Choosing a pasture',
		focus: 'Match descriptions of good and bad things to their nouns.',
		steps: [
			{
				place: 'Well',
				scene: 'Fill a vessel for the walk to the pasture. Ask for a jug.',
				choices: [147, 47, 48],
				gloss: ['a jug', 'a cup', 'cups'],
			},
			{
				place: 'Field',
				scene: 'The first plot is covered in thorns. Describe it as bad land.',
				choices: [3314, 3319, 3316],
				gloss: ['bad land', 'good land', 'a bad thing'],
			},
			{
				place: 'Flock',
				scene:
					'The next plot has fresh grass and shade. Tell the shepherd it is good land.',
				choices: [3319, 3314, 3321],
				gloss: ['good land', 'bad land', 'a good thing'],
			},
			{
				place: 'Market',
				scene:
					'Choose a herd for the new pasture. Ask the trader for good cows.',
				choices: [3318, 3313, 3324],
				gloss: ['good cows', 'bad cows', 'good women'],
			},
			{
				place: 'Home',
				scene:
					'Your family has found water and grass. Describe these blessings as “good things.”',
				choices: [3322, 3321, 3317],
				gloss: ['good things', 'a good thing', 'bad things'],
			},
		],
	},
	{
		number: 10,
		title: 'The scribe’s workshop',
		focus: 'Distinguish Resh and Dalet and recognize both forms of Mem.',
		steps: [
			{
				place: 'Market',
				scene:
					'The scribe starts a sign for the road. Find Dalet, the first letter of the Hebrew word for road.',
				choices: [154, 153, 155],
				gloss: ['Dalet', 'Resh', 'Mem'],
			},
			{
				place: 'Field',
				scene:
					'Complete the first two letters of the road sign. Choose Resh for the second letter.',
				choices: [153, 154, 156],
				gloss: ['Resh', 'Dalet', 'final Mem'],
			},
			{
				place: 'Well',
				scene:
					'The scribe begins a label for water. Choose the ordinary Mem used at the start of a word.',
				choices: [155, 156, 154],
				gloss: ['Mem', 'final Mem', 'Dalet'],
			},
			{
				place: 'Home',
				scene:
					'Finish the water label for your jar. Choose Mem Sofit, the form used at the end.',
				choices: [156, 155, 153],
				gloss: ['final Mem', 'Mem', 'Resh'],
			},
		],
	},
]
