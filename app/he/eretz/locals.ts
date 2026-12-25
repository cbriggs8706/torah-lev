// Each exchange uses recorded Aleph with Beth lines. The scene supplies the
// referent for short questions such as “Who?” and “Where?”.
export const locals: Record<
	string,
	{
		name: string
		role: string
		context: string
		turns: [number, number, number][]
	}[]
> = {
	'Shepherd camp': [
		{
			name: 'Yoel',
			role: 'Packer',
			context:
				'Greet Yoel. He needs the big donkey for the packs. It is resting under the tree.',
			turns: [
				[21, 21, 12],
				[1912, 3266, 3409],
			],
		},
		{
			name: 'Tirzah',
			role: 'Shepherd',
			context:
				'Tirzah hears a cry. Identify the sound of the flock and point out the sheep in the field.',
			turns: [
				[11, 3516, 3517],
				[10, 3279, 3269],
			],
		},
		{
			name: 'Haggai',
			role: 'Guide',
			context:
				'Show Haggai the tree in the field where the flock rests, then point to the cow in its shade.',
			turns: [
				[1853, 3288, 3289],
				[1889, 3265, 3263],
			],
		},
	],
	Jericho: [
		{
			name: 'Adah',
			role: 'Spring keeper',
			context:
				'Greet Adah at the spring. When she needs water for the cup, point out the water in the jar.',
			turns: [
				[21, 21, 12],
				[3375, 3381, 3376],
			],
		},
		{
			name: 'Uri',
			role: 'Potter',
			context:
				'Greet the potter. When he asks what you need for the spring, request a jar.',
			turns: [
				[21, 21, 12],
				[11, 170, 380],
			],
		},
		{
			name: 'Zillah',
			role: 'Traveler',
			context:
				'The woman who brought water is here. Tell Zillah where she is and point out the jar she carries.',
			turns: [
				[1827, 720, 719],
				[11, 3420, 3414],
			],
		},
	],
	'Salt Sea': [
		{
			name: 'Naamah',
			role: 'Salt gatherer',
			context:
				'Tell Naamah you need salt for the fish. Volunteer to carry it yourself.',
			turns: [
				[11, 283, 196],
				[67, 55, 61],
			],
		},
		{
			name: 'Hiram',
			role: 'Porter',
			context:
				'The woman who supplied the salt is over there. A man by the horse took the silver.',
			turns: [
				[1828, 719, 720],
				[1821, 3272, 3273],
			],
		},
		{
			name: 'Keziah',
			role: 'Guide',
			context: 'Return the greeting. Name the sea beside these salt beds.',
			turns: [
				[21, 21, 11],
				[11, 217, 284],
			],
		},
	],
	Kinneret: [
		{
			name: 'Zebadiah',
			role: 'Fisher',
			context:
				'Ask for fish. When the fisher shows you the live catch, say it is good.',
			turns: [
				[11, 189, 283],
				[1883, 4, 12],
			],
		},
		{
			name: 'Dinah',
			role: 'Net mender',
			context:
				'The live fish is in your hand. Point out the rest of the catch over there.',
			turns: [
				[1888, 3411, 3409],
				[1911, 719, 720],
			],
		},
		{
			name: 'Asaph',
			role: 'Traveler',
			context:
				'Welcome Asaph. Tell him which sea he has reached on the road to Kinneret.',
			turns: [
				[21, 21, 12],
				[11, 284, 217],
			],
		},
	],
	Beersheba: [
		{
			name: 'Neri',
			role: 'Herder',
			context:
				'The desert flock is over there. Tell Neri you heard it when he calls out the sound.',
			turns: [
				[3429, 719, 720],
				[3516, 353, 384],
			],
		},
		{
			name: 'Abigail',
			role: 'Spinner',
			context:
				'Tell Abigail a young man is arriving with a camel. Point out the camel on the road.',
			turns: [
				[67, 3113, 3143],
				[10, 3261, 3262],
			],
		},
		{
			name: 'Elkanah',
			role: 'Guide',
			context:
				'Greet the guide, then tell him where to find the tents in the wilderness.',
			turns: [
				[21, 21, 12],
				[10, 3286, 3270],
			],
		},
	],
	Bethel: [
		{
			name: 'Boaz',
			role: 'Wood gatherer',
			context:
				'The damaged trees are in the wilderness. Direct Boaz to the little house on the mountain next.',
			turns: [
				[1910, 3291, 3290],
				[1916, 3270, 3285],
			],
		},
		{
			name: 'Noa',
			role: 'Carpenter',
			context: 'Order a wooden chair for the old man. He is inside the house.',
			turns: [
				[11, 1807, 1805],
				[1915, 3273, 3275],
			],
		},
		{
			name: 'Joash',
			role: 'Guide',
			context:
				'The visitors are on the road. Tell Joash to look for the man walking behind the donkeys.',
			turns: [
				[1824, 3278, 3277],
				[67, 3271, 3272],
			],
		},
	],
	Shiloh: [
		{
			name: 'Hannah',
			role: 'Oil presser',
			context:
				'Greet Hannah at the press. Ask for oil to light the household lamp.',
			turns: [
				[21, 21, 12],
				[11, 525, 196],
			],
		},
		{
			name: 'Asa',
			role: 'Lamp maker',
			context:
				'Asa needs someone with a jar. Tell him you have a small one. He asks what it holds for his lamps. Say oil.',
			turns: [
				[67, 3387, 3388],
				[11, 525, 283],
			],
		},
		{
			name: 'Michal',
			role: 'Traveler',
			context:
				'Greet Michal. She has an empty jar. Offer her the water in your cup.',
			turns: [
				[21, 21, 12],
				[3376, 3380, 3375],
			],
		},
	],
	Shechem: [
		{
			name: 'Jael',
			role: 'Weaver',
			context: 'Greet the weaver. Tell her you need a tent for your guests.',
			turns: [
				[21, 21, 12],
				[11, 41, 45],
			],
		},
		{
			name: 'Oren',
			role: 'Dyer',
			context:
				'Name the two people bringing wool, a father and son. They are resting under the tree.',
			turns: [
				[67, 3253, 3252],
				[10, 3267, 3262],
			],
		},
		{
			name: 'Hadassah',
			role: 'Guide',
			context:
				'Count the mountains flanking the valley. Say “two mountains.” Then point out the little house on the mountain.',
			turns: [
				[11, 3365, 103],
				[1916, 3270, 3276],
			],
		},
	],
	Hebron: [
		{
			name: 'Caleb',
			role: 'Vine grower',
			context:
				'The good fruit is right here. Tell Caleb you want a bunch of grapes using the plural.',
			turns: [
				[1913, 720, 719],
				[11, 691, 690],
			],
		},
		{
			name: 'Tamar',
			role: 'Fruit dryer',
			context:
				'Name the figs on the drying mat. Point to the good fruit over there.',
			turns: [
				[11, 702, 693],
				[1913, 719, 720],
			],
		},
		{
			name: 'Baruch',
			role: 'Traveler',
			context:
				'Greet Baruch, then name the hills of Judah where his journey has brought him.',
			turns: [
				[21, 21, 12],
				[11, 3329, 3365],
			],
		},
	],
	'Jordan ford': [
		{
			name: 'Reuel',
			role: 'Baker',
			context:
				'Ask for bread for the crossing. The man who shared his loaf is beside the horse.',
			turns: [
				[11, 380, 283],
				[1818, 3272, 3275],
			],
		},
		{
			name: 'Keren',
			role: 'Water carrier',
			context:
				'The jar is empty, but there is water in the cup. Tell Keren the woman who filled it is here.',
			turns: [
				[3376, 3380, 3381],
				[1827, 720, 719],
			],
		},
		{
			name: 'Eitan',
			role: 'Guide',
			context:
				'The girl on the riverbank is over there. When Eitan asks who crossed the ford, say “I crossed.”',
			turns: [
				[3430, 719, 720],
				[67, 825, 731],
			],
		},
	],
}

export const glosses: Record<number, string> = {
	4: 'Good!',
	10: 'Where?',
	11: 'What?',
	12: 'No.',
	21: 'Shalom!',
	41: 'a tent',
	45: 'a house',
	55: 'I.',
	61: 'He.',
	67: 'Who?',
	103: 'mountains',
	170: 'a jar',
	189: 'a fish',
	196: 'water',
	217: 'the Salt Sea',
	283: 'salt',
	284: 'the Sea of Kinneret',
	353: 'I heard.',
	380: 'bread',
	384: 'I gave.',
	525: 'oil',
	690: 'a grape',
	691: 'grapes',
	693: 'olives',
	702: 'figs',
	719: 'Over there.',
	720: 'Right here.',
	731: 'I returned.',
	825: 'I crossed.',
	1805: 'a wooden cup',
	1807: 'a wooden chair',
	1818: 'Where is the man who gave the woman bread?',
	1821: 'Where is the man who took the silver?',
	1824: 'Where are the people who came?',
	1827: 'Where is the woman who gave a cup of water?',
	1828: 'Where is the woman who gave the man salt?',
	1853: 'Where is the tree with the flock under it?',
	1883: 'These fish are alive.',
	1888: 'Where is the live fish?',
	1889: 'Where is the big cow?',
	1910: 'Where are the bad trees?',
	1911: 'Where are all those fish?',
	1912: 'Where is the big donkey?',
	1913: 'Where is the good fruit?',
	1915: 'Where is the old man?',
	1916: 'Where is the little house?',
	3113: 'a young man and a camel',
	3143: 'a young man and a donkey',
	3252: 'a father and daughter',
	3253: 'a father and son',
	3261: 'The camel is on the road.',
	3262: 'The camels are under the tree.',
	3263: 'The cow is on the mountain.',
	3265: 'The cow is under the tree.',
	3266: 'The donkey is under the tree.',
	3267: 'A father and son are under the tree.',
	3269: 'The horses are in the field.',
	3270: 'The house is on the mountain.',
	3271: 'The man is behind the donkeys.',
	3272: 'The man is beside the horse.',
	3273: 'The man is in the house.',
	3275: 'The man is on the roof.',
	3276: 'The man is on the mountain.',
	3277: 'The people are in the field.',
	3278: 'The people are on the road.',
	3279: 'The sheep are in the field.',
	3285: 'The tent is in the wilderness.',
	3286: 'The tents are in the wilderness.',
	3288: 'The tree is in the field.',
	3289: 'The tree is on the mountain.',
	3290: 'The trees are in front of the big house.',
	3291: 'The trees are in the wilderness.',
	3329: 'the mountains of Judah',
	3365: 'two mountains',
	3375: 'There is no water in the cup.',
	3376: 'There is no water in the jar.',
	3380: 'There is water in the cup.',
	3381: 'There is water in the jar.',
	3387: 'I have a small jar.',
	3388: 'He has a camel.',
	3409: 'The donkey is in the water.',
	3411: 'The fish is in the hand.',
	3414: 'The man has a camel.',
	3420: 'The woman has a jar.',
	3429: 'Where is the flock out in the wilderness?',
	3430: 'Where is the girl on the riverbank?',
	3516: 'The sound of a flock!',
	3517: 'The sound of a horse!',
}
