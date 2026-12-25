import { useId } from 'react'
import { Livestock } from './livestock'

const hues = {
	grain: ['#fff2a2', '#f1ae29', '#b45914'],
	clay: ['#ffc082', '#bf562b', '#772e1c'],
	stream: ['#ddffff', '#46c7db', '#18739c'],
	stone: ['#fff9d4', '#f2cf8e', '#b47b48'],
	bread: ['#ffe6a0', '#ed993c', '#953717'],
	grass: ['#e8e390', '#95b248', '#395b34'],
	sky: ['#5cb5c4', '#a2d7d4', '#ffecc3'],
}
export function MatchArt({ word }: { word: string }) {
	const id = useId().replaceAll(':', '')
	const color = (key: keyof typeof hues) => 'url(#' + id + key + ')'
	if (word === 'sheep') return <Livestock kind="sheep" shorn={false} />
	return (
		<svg aria-hidden="true" viewBox="0 0 140 120" className="match-art">
			<defs>
				{Object.entries(hues).map(([key, [light, mid, dark]]) => (
					<linearGradient
						key={key}
						id={id + key}
						x1="0"
						y1="0"
						x2={key === 'sky' ? 0 : 0.38}
						y2="1"
					>
						<stop stopColor={light} />
						<stop offset=".56" stopColor={mid} />
						<stop offset="1" stopColor={dark} />
					</linearGradient>
				))}
				<clipPath id={id + 'hill'}>
					<ellipse cx="70" cy="60" rx="64" ry="51" />
				</clipPath>
			</defs>
			<ellipse
				cx="70"
				cy="104"
				rx={word === 'wheat' ? 30 : 55}
				ry="6"
				fill="#663617"
				opacity=".18"
			/>
			<g
				stroke="#733e1a"
				strokeWidth="1.6"
				strokeLinejoin="round"
				strokeLinecap="round"
			>
				{word === 'wheat' && (
					<>
						{[-41, 41, -21, 21, 0].map((angle, i) => (
							<g
								key={angle}
								transform={
									'rotate(' +
									angle +
									' 70 78) translate(0 ' +
									(i < 2 ? 7 : 0) +
									')'
								}
							>
								<path d="M68 102L69 29H71L73 102Z" fill={color('grain')} />
								<path
									d="M70 75Q51 71 51 49Q68 61 70 75Z"
									fill={i % 2 ? '#bdb040' : '#c88519'}
								/>
								<path
									d="M70 30Q62 23 70 6Q78 20 70 30Z"
									fill={color('grain')}
								/>
								{[0, 1, 2, 3].map((j) => (
									<g
										key={j}
										transform={'translate(0 ' + j * 9 + ')'}
										fill={color('grain')}
										strokeWidth="1.1"
									>
										<path d="M70 35Q60 35 59 18Q72 24 70 35Z" />
										<path d="M70 35Q80 35 81 18Q68 24 70 35Z" />
									</g>
								))}
							</g>
						))}
						<path d="M58 73Q71 77 83 73L82 83Q70 87 58 82Z" fill="#ac4022" />
						<path
							d="M60 76L82 80M60 80L82 76"
							stroke="#ef8955"
							strokeWidth="2.3"
						/>
					</>
				)}
				{word === 'water' && (
					<>
						<g transform="rotate(51 54 54)">
							<path
								d="M41 33Q9 24 26 65"
								fill="none"
								stroke="#783319"
								strokeWidth="11"
							/>
							<path
								d="M41 33Q9 24 26 65"
								fill="none"
								stroke="#da753b"
								strokeWidth="7"
							/>
							<path
								d="M39 11H69L64 32C107 46 74 91 67 94H39C30 90 0 44 44 32Z"
								fill={color('clay')}
							/>
							<ellipse
								cx="54"
								cy="12"
								rx="18"
								ry="5"
								fill="#723116"
								stroke="#e99560"
								strokeWidth="4"
							/>
							<path
								d="M25 52Q53 61 82 52M26 62Q56 71 82 62M42 24Q55 29 66 24"
								stroke="#ffcf86"
								strokeWidth="3"
								fill="none"
							/>
						</g>
						<ellipse
							cx="95"
							cy="98"
							rx="37"
							ry="10"
							fill={color('stream')}
							stroke="#14728a"
						/>
						<path
							d="M76 27C121 16 121 65 120 84L129 75Q129 85 118 95L95 94Q83 86 88 78L102 87C108 55 105 33 76 34Z"
							fill={color('stream')}
							stroke="#167999"
						/>
						<path
							d="M84 30Q118 29 110 79M73 99Q97 105 117 99"
							stroke="#eefcfc"
							strokeWidth="3"
							fill="none"
						/>
						<path
							d="M95 51Q84 64 94 66Q103 66 95 51Z"
							fill={color('stream')}
							stroke="#2283a0"
						/>
					</>
				)}
				{word === 'bread' && (
					<>
						<path
							d="M8 77Q70 110 132 77L116 99Q69 113 24 99Z"
							fill={color('clay')}
						/>
						{[0, 1, 2].map((i) => (
							<g
								key={i}
								transform={
									'translate(' +
									[52, 90, 62][i] +
									' ' +
									[48, 68, 80][i] +
									') rotate(' +
									[-25, 17, -8][i] +
									')'
								}
							>
								<ellipse rx="44" ry="21" fill={color('bread')} />
								<ellipse cy="-5" rx="43" ry="20" fill={color('bread')} />
								{[-21, 0, 21].map((x) => (
									<g key={x} transform={'translate(' + x + ' -7)'}>
										<path
											d="M3 -11Q-9 -3 -7 10Q-3 0 8 -8Z"
											fill="#a8551a"
											stroke="none"
										/>
										<path
											d="M3 -11Q-9 -3 -7 10"
											stroke="#fff0bb"
											strokeWidth="3"
											fill="none"
										/>
									</g>
								))}
							</g>
						))}
					</>
				)}
				{word === 'house' && (
					<>
						<path d="M14 38L91 47V106L14 90Z" fill={color('stone')} />
						<path d="M91 47L125 30V87L91 106Z" fill="#a86939" />
						<path d="M10 24L47 9L129 16L93 36Z" fill="#fff0bb" />
						<path d="M10 24L93 36V50L10 39Z" fill={color('stone')} />
						<path d="M93 36L129 16V33L93 50Z" fill="#bc824c" />
						<path d="M22 92V54L51 58V98Z" fill="#542c19" />
						<path d="M27 60L43 62V96L27 93Z" fill="#905127" />
						<path d="M32 61V93M38 62V94M28 70L42 72M28 85L42 87" fill="none" />
						<path
							d="M61 59L81 62V80L61 77ZM103 58L115 52V68L103 75Z"
							fill="#48281d"
						/>
						<path d="M18 48L54 53L57 59L15 54Z" fill="#87512c" />
						<path d="M19 90L53 97L46 104L10 96Z" fill="#f7d091" />
						<path
							d="M66 87Q58 95 65 103H78Q86 95 76 87L79 84H63Z"
							fill={color('clay')}
						/>
					</>
				)}
				{word === 'field' && (
					<g clipPath={'url(#' + id + 'hill)'} strokeWidth="1">
						<rect width="140" height="120" fill={color('sky')} stroke="none" />
						<circle
							cx="84"
							cy="32"
							r="14"
							fill="#ffe07b"
							stroke="#fff8ce"
							strokeWidth="3"
						/>
						<path
							d="M0 49Q29 19 71 51Q104 30 142 40V112H0Z"
							fill="#679674"
							stroke="none"
						/>
						<path
							d="M0 47Q31 59 90 46Q110 43 141 53V108H0Z"
							fill={color('grass')}
						/>
						<path d="M0 68Q73 63 140 59V115H0Z" fill="#ab5e27" />
						{[-2, -1, 0, 1, 2, 3].map((i) => (
							<path
								key={i}
								d={
									'M' +
									(65 + i * 14) +
									' 64L' +
									(68 + i * 13) +
									' 64L' +
									(64 + i * 38) +
									' 117H' +
									(38 + i * 38) +
									'Z'
								}
								fill={i % 2 ? color('grass') : color('grain')}
							/>
						))}
						{[23, 34, 115].map((x, i) => (
							<g key={x} transform={'translate(' + x + ' ' + i * 3 + ')'}>
								<path d="M0 64V32" strokeWidth="4" />
								<path
									d="M0 19Q-14 56 0 53Q14 56 0 19Z"
									fill="#275b42"
									stroke="#203e29"
								/>
							</g>
						))}
					</g>
				)}
			</g>
		</svg>
	)
}
