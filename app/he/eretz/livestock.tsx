import { useId, type CSSProperties } from 'react'
import './livestock.css'

const coats: Record<string, string[]> = {
	horse: ['#ffc57c', '#af4c21', '#542719', '#2c1714'],
	donkey: ['#efe3d5', '#95867b', '#5c4d43', '#302627'],
	bull: ['#a16b4e', '#512e26', '#241718', '#191417'],
	cow: ['#fffdf1', '#fff5d8', '#cc9e74', '#884523'],
	goat: ['#ffe6b6', '#d49449', '#834023', '#412019'],
	sheep: ['#fffdf7', '#fff2d1', '#c9a175', '#59392e'],
}

export function Livestock({ kind, shorn }: { kind: string; shorn: boolean }) {
	const id = useId().replaceAll(':', '')
	const [light, mid, dark, hair] = coats[kind] || coats.sheep
	const sheep = kind === 'sheep',
		goat = kind === 'goat',
		bull = kind === 'bull',
		cow = kind === 'cow',
		donkey = kind === 'donkey',
		horse = kind === 'horse'
	const mount = horse || donkey
	const heavy = bull || cow
	const fleecy = sheep && !shorn
	const coat = 'url(#' + id + '-coat)'
	const face = sheep ? '#614032' : coat
	const ink = '#38251d'
	const wool =
		'M28 56Q23 43 38 41Q44 30 57 36Q63 29 76 35Q90 29 96 38Q113 35 114 51Q126 63 114 74Q114 88 99 87Q93 97 78 91Q67 96 58 89Q43 94 37 85Q23 86 26 72Q17 63 28 56Z'
	function leg(back: boolean, far: boolean) {
		const x = (back ? 44 : 99) + (far ? 5 : -4)
		const width = heavy ? 1.25 : 1
		return (
			<g
				className={'stride' + (back === far ? ' opposite' : '')}
				style={{ '--joint': x + 'px' } as CSSProperties}
			>
				<g
					transform={
						'translate(' + x + ' ' + (far ? -4 : 0) + ') scale(' + width + ' 1)'
					}
					fill={far ? dark : coat}
				>
					<path
						d={
							back
								? 'M-10 62Q-11 75 -7 80L-13 92L-10 109L-5 109L-6 94L6 81Q13 76 10 62Z'
								: 'M-8 62L-5 85L-6 92L-3 108L2 108L2 94L4 88L10 63Z'
						}
					/>
					<path
						fill={sheep || goat ? hair : '#f6e4c9'}
						d={back ? 'M-11 98L-6 99L-5 109H-10Z' : 'M-5 99L2 97V109H-3Z'}
					/>
					<path
						fill="#271c18"
						d={back ? 'M-10 107L-5 106L-1 113H-11Z' : 'M-4 107L2 106L6 113H-4Z'}
					/>
				</g>
			</g>
		)
	}
	return (
		<svg
			className="livestock"
			aria-hidden="true"
			viewBox="0 0 160 122"
			style={
				{
					'--lower': mount ? '69deg' : heavy ? '54deg' : '57deg',
					'--phase': Object.keys(coats).indexOf(kind) * -1.12 + 's',
				} as CSSProperties
			}
		>
			<defs>
				<linearGradient id={id + '-coat'} x1="0" y1="0" x2=".16" y2="1">
					<stop stopColor={light} />
					<stop offset=".38" stopColor={mid} />
					<stop offset=".78" stopColor={mid} />
					<stop offset="1" stopColor={dark} />
				</linearGradient>
				<radialGradient id={id + '-shadow'}>
					<stop stopColor="#231b10" stopOpacity=".68" />
					<stop offset="1" stopColor="#482509" stopOpacity="0" />
				</radialGradient>
			</defs>
			<ellipse
				fill={'url(#' + id + '-shadow)'}
				cx="74"
				cy="110"
				rx="71"
				ry="11"
			/>
			<g
				stroke={ink}
				strokeWidth="1.3"
				strokeLinejoin="round"
				strokeLinecap="round"
			>
				{leg(true, true)}
				{leg(false, true)}
				<g className="switch-tail">
					{horse ? (
						<path
							fill={hair}
							d="M35 44C3 41 21 77 4 91Q16 89 19 78L12 96C32 85 20 56 36 50Z"
						/>
					) : goat || sheep ? (
						<path
							fill={coat}
							d={
								goat ? 'M36 54Q18 51 18 33L35 44Z' : 'M36 52Q13 53 24 76L37 64Z'
							}
						/>
					) : (
						<>
							<path
								stroke={dark}
								strokeWidth="4"
								fill="none"
								d="M36 48Q21 46 22 62L18 84"
							/>
							<path fill={hair} d="M18 79Q22 90 11 97Q10 86 18 79Z" />
						</>
					)}
				</g>
				{cow && (
					<path
						fill="#eb9c7a"
						d="M42 76Q43 89 49 89V95H53L54 90H61L63 95H66V87L72 80Z"
					/>
				)}
				<path
					fill={coat}
					d={
						fleecy
							? wool
							: heavy
								? 'M28 52Q32 36 55 41L80 41Q97 28 111 41L119 62Q117 83 99 85Q84 93 57 83L36 77Q25 68 28 52Z'
								: 'M28 54Q33 34 53 41Q69 47 94 40Q113 37 115 61Q111 81 94 80Q75 89 51 78Q25 85 28 54Z'
					}
				/>
				{cow && (
					<path
						fill={hair}
						stroke="none"
						d="M37 43L55 42Q50 48 61 54Q70 64 52 68L47 77Q28 75 29 55ZM79 43Q95 31 105 39L98 58Q88 62 86 55L75 54ZM78 88L73 76Q84 63 91 76L94 86Z"
					/>
				)}
				{donkey && <path stroke={dark} strokeWidth="4" d="M82 44L89 63" />}
				{leg(true, false)}
				{leg(false, false)}
				<path
					fill={coat}
					stroke="none"
					d="M30 60Q36 46 49 52Q65 58 50 75L33 72ZM88 58L105 50L107 70L88 75Z"
				/>
				{cow && (
					<path
						fill={hair}
						stroke="none"
						d="M29 58Q44 42 55 60L46 69L43 80L33 78Z"
					/>
				)}
				{fleecy && (
					<>
						<path fill={coat} stroke="none" d={wool} />
						<path
							fill="none"
							stroke="#dcb889"
							strokeWidth="2.4"
							d="M29 61Q36 71 45 64Q54 74 63 67M53 50Q63 57 70 49M68 77Q74 85 84 77Q94 83 99 72M83 56Q92 64 99 55M35 78Q43 87 53 78"
						/>
					</>
				)}
				<path
					stroke={light}
					fill="none"
					strokeWidth="3"
					d="M35 52Q39 45 49 46"
					opacity=".65"
				/>
				<g className="graze">
					{mount && (
						<path
							fill={hair}
							d={
								horse
									? 'M119 17Q99 7 89 28L76 40L85 39L79 46Q104 43 118 22Z'
									: 'M115 24L100 21L87 41L103 35Z'
							}
						/>
					)}
					<path
						fill={coat}
						stroke="none"
						d={
							mount
								? 'M81 48Q98 10 118 18L123 38Q111 47 112 68Q102 82 89 73Z'
								: 'M85 49L114 33L125 54L110 75Q103 88 89 73Z'
						}
					/>
					{mount ? (
						<path fill="none" d="M87 40Q104 11 118 19M121 38Q110 49 112 67" />
					) : (
						<path fill="none" d="M97 41L115 34M122 57L108 76" />
					)}
					<g transform={mount ? 'translate(0 -16)' : 'translate(0 0)'}>
						{mount && (
							<path
								fill={coat}
								d={
									donkey
										? 'M117 37Q93 20 103 18Q113 16 122 35Q123 10 130 18L126 38Z'
										: 'M114 37L115 23L122 34L127 24L128 40Z'
								}
							/>
						)}
						{goat && (
							<>
								<path
									fill="#edd6a5"
									d="M117 41Q115 22 96 17Q120 17 124 40ZM127 40Q129 22 111 11Q132 18 132 40Z"
								/>
								<path fill={hair} d="M129 59L127 81L139 64Z" />
							</>
						)}
						{heavy && (
							<path
								fill="#fff0c6"
								d={
									bull
										? 'M116 42Q93 40 96 18Q102 35 122 33L128 35Q141 34 143 16Q150 40 130 44Z'
										: 'M115 41Q102 39 105 28Q110 35 119 35L130 36L138 26Q140 38 130 42Z'
								}
							/>
						)}
						<path
							fill={face}
							d={
								mount
									? 'M110 39Q117 25 130 37L151 59Q154 70 142 70L125 59Q106 60 110 39Z'
									: 'M108 43Q112 29 130 36L145 57Q148 68 136 67L120 62Q104 58 108 43Z'
							}
						/>
						{!mount && (
							<path
								fill={sheep ? hair : dark}
								d="M118 44Q104 39 96 49Q108 55 118 44Z"
							/>
						)}
						{horse && (
							<path fill={hair} d="M111 35Q125 25 135 42L121 38L112 46Z" />
						)}
						{(horse || goat || cow) && (
							<path
								fill="#fff9e3"
								stroke="none"
								d="M123 35L132 39L143 60L137 60Z"
							/>
						)}
						{sheep && (
							<path
								fill="#ffefd3"
								d="M106 41Q103 32 113 32Q122 24 130 35Q136 45 124 42Q114 46 106 41Z"
							/>
						)}
						<path
							fill={cow ? '#eea58a' : donkey ? '#fff4dc' : '#37251e'}
							d={
								mount
									? 'M136 66Q135 57 148 55Q158 65 148 70Q140 72 136 66Z'
									: 'M132 63Q132 55 143 55Q152 62 142 68Q134 69 132 63Z'
							}
						/>
						<circle cx="126" cy="46" r="2.9" fill="#140d08" />
						<circle cx="127" cy="45" r="1.1" fill="white" stroke="none" />
						<circle cx={mount ? 148 : 143} cy="60" r="1.6" fill="#1a110b" />
					</g>
				</g>
			</g>
		</svg>
	)
}
