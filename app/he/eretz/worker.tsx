import { useId, type CSSProperties } from 'react'
import './worker.css'

const clothing: Record<string, string[]> = {
	farmer: ['#91432a', '#ce7141', '#ffd388', '#f1dfbc', '#ac8352'],
	shepherd: ['#1d4345', '#398880', '#86c9bd', '#e9bd73', '#a34923'],
	baker: ['#783329', '#c85029', '#ffa35f', '#ffe6ae', '#32706b'],
	potter: ['#232d58', '#405f9f', '#9db9e1', '#ffedcb', '#b14c2c'],
}
export function Worker({ role, working }: { role: string; working: boolean }) {
	const farmer = role === 'farmer',
		baker = role === 'baker',
		potter = role === 'potter',
		shepherd = role === 'shepherd'
	const id = useId().replaceAll(':', '')
	const [dark, base, light, linen, scarf] = clothing[role] || clothing.farmer
	const robe = 'url(#' + id + 'cloth)'
	const skin = 'url(#' + id + 'skin)'
	const female = baker || potter
	const hair = '#33201a'
	const leather = '#683e24'
	const ink = '#432518'
	function leg(near: boolean) {
		return (
			<g
				className={near ? 'worker-step' : 'worker-step far'}
				fill={near ? skin : '#86452b'}
			>
				<path d="M36 90L56 90 50 121Q54 130 49 143L49 150Q52 153 61 154L61 158H39L40 149 36 121Z" />
				<path d="M39 152L48 150 55 155 62 155 63 159H38Z" fill={leather} />
				<path
					d="M39 146L49 144M40 142L49 147"
					stroke={leather}
					strokeWidth="2.5"
				/>
			</g>
		)
	}
	return (
		<svg
			viewBox="0 0 104 164"
			className={
				'worker-art ' + (working ? 'at-work' : 'on-foot') + ' job-' + role
			}
			aria-hidden="true"
			style={
				{
					'--phase': Object.keys(clothing).indexOf(role) * -0.21 + 's',
				} as CSSProperties
			}
		>
			<defs>
				{[
					[dark, base, light],
					[
						potter ? '#7c4228' : '#8f4c29',
						potter ? '#b46940' : '#ca7744',
						'#f6b46f',
					],
					['#874022', '#dd7041', '#ffc280'],
				].map(([shade, mid, shine], i) => (
					<linearGradient
						id={id + ['cloth', 'skin', 'clay'][i]}
						key={i}
						x1="0"
						x2="1"
						y1=".8"
						y2=".35"
					>
						<stop stopColor={shade} />
						<stop offset=".57" stopColor={mid} />
						<stop offset="1" stopColor={shine} />
					</linearGradient>
				))}
				<radialGradient id={id + 'shadow'}>
					<stop stopColor="#402414" stopOpacity=".65" />
					<stop offset="1" stopColor="#523615" stopOpacity="0" />
				</radialGradient>
			</defs>
			<ellipse
				cx="49"
				cy="157"
				rx="37"
				ry="6"
				fill={'url(#' + id + 'shadow)'}
			/>
			<g
				stroke={ink}
				strokeWidth="1.3"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<g transform="translate(9 0)">{leg(false)}</g>
				{leg(true)}
				<path
					fill={robe}
					d={
						farmer
							? 'M33 70Q27 111 20 115Q43 126 70 116L62 70Z'
							: 'M31 70Q32 99 18 139Q48 150 74 139L61 70Z'
					}
				/>
				<g transform={farmer ? 'translate(8 15) scale(.85)' : ''}>
					<path
						stroke="none"
						fill={dark}
						opacity=".8"
						d="M37 88L35 141L28 139ZM50 91L56 142L49 140Z"
					/>
					<path
						stroke="none"
						fill={light}
						opacity=".8"
						d="M57 91L66 138L61 139Z"
					/>
				</g>
				<path
					stroke={linen}
					strokeWidth="3"
					fill="none"
					d={farmer ? 'M23 112Q45 120 68 113' : 'M21 136Q52 144 71 136'}
				/>
				<g className="worker-chest">
					<path
						d="M52 39Q66 39 68 64L83 74 80 80Q64 76 60 71L51 53"
						fill={skin}
					/>
					{shepherd && (
						<g className="worker-staff">
							<path
								d="M83 149L86 21Q85 10 94 12Q101 14 96 24"
								stroke="#502d17"
								strokeWidth="5"
								fill="none"
							/>
							<path
								d="M84 148L87 21Q88 11 95 14"
								stroke="#c78c4a"
								strokeWidth="2"
								fill="none"
							/>
							<path d="M79 78Q77 68 86 70Q92 73 88 79L81 81Z" fill={skin} />
						</g>
					)}
					<path
						d="M36 34Q51 31 61 41L68 55 63 72 30 74Q18 44 36 34Z"
						fill={robe}
					/>
					<path d="M55 39L50 63 63 47L61 40Z" fill={linen} />
					<path d="M29 68Q48 74 64 68V76Q48 81 30 75Z" fill={leather} />
					<path d="M32 70L43 73M56 73L63 71" stroke="#d29350" strokeWidth="2" />
					<path d="M39 35L40 24 54 25 55 39 51 48Z" fill={skin} />
					<g className="worker-head">
						{female && (
							<path d="M38 10Q23 12 26 28L13 58 30 55 46 28Z" fill={scarf} />
						)}
						<path fill={hair} d="M33 27Q22 8 44 6Q63 3 63 20L50 32 35 33Z" />
						<path
							fill={skin}
							d="M43 12L60 13 61 21 65 26 61 27Q61 36 54 35L43 30Q34 28 37 21L42 23Z"
						/>
						<path fill={hair} d="M35 14Q38 10 52 12L44 21 42 27 39 22L34 23Z" />
						{!female && (
							<path
								fill={hair}
								d="M43 22L50 27 56 26 62 29 59 30 60 34 55 41 44 33Z"
							/>
						)}
						<path d="M54 19L59 19M58 30L61 30" fill="none" />
						<circle cx="57.5" cy="22" r="1.45" fill={hair} stroke="none" />
						{female && (
							<circle cx="40" cy="27" r="2.4" stroke="#f9c76d" fill="none" />
						)}
						<path
							d="M30 17Q31 3 51 4Q61 5 64 14L43 18 33 24Z"
							fill={female ? scarf : linen}
						/>
						<path
							d="M31 17Q45 9 62 12L64 16Q48 14 32 22Z"
							fill={female ? linen : scarf}
						/>
						<path
							d="M35 12Q42 6 52 7"
							fill="none"
							stroke="#ffe5b9"
							strokeWidth="2"
						/>
					</g>
					<path
						d="M29 25L37 23 27 51 32 89 17 84 21 47Z"
						fill={female ? scarf : linen}
					/>
					<path
						d="M32 30L24 53 26 77"
						fill="none"
						stroke={female ? linen : scarf}
						strokeWidth="2"
					/>
					{farmer && (
						<g fill="#edbb4b" stroke="#936126">
							{[0, 1, 2, 3].map((i) => (
								<g key={i} transform={'rotate(' + (i * 8 - 8) + ' 79 72)'}>
									<path d="M71 96L80 51" />
									<path d="M79 60Q73 54 83 40Q87 54 79 60Z" />
								</g>
							))}
							<path d="M73 77L82 78" strokeWidth="4" />
						</g>
					)}
					<g className="worker-carry">
						{baker && (
							<g>
								{[0, 1, 2].map((i) => (
									<g
										key={i}
										transform={
											'translate(' +
											(55 + 14 * i) +
											' ' +
											(i === 1 ? 54 : 60) +
											') rotate(15)'
										}
									>
										<ellipse rx="9" ry="14" fill="#eeb15a" />
										<path
											d="M-5 -5L4 -9M-5 2L4 -2"
											stroke="#a04f21"
											strokeWidth="2"
										/>
									</g>
								))}
								<path d="M40 61H96L88 83Q66 89 49 81Z" fill="#b36b2e" />
								<path
									d="M41 63H95M44 68H92M47 75H90M50 80H87"
									stroke="#edb969"
									strokeWidth="3"
								/>
								<path
									d="M48 63L55 81M61 63L63 83M75 63L74 83M89 63L83 82"
									stroke={leather}
									fill="none"
								/>
							</g>
						)}
						{potter && (
							<g>
								<path
									d="M57 46Q34 42 52 68M80 46Q102 41 88 67"
									fill="none"
									stroke="#9d4e29"
									strokeWidth="5"
								/>
								<path
									d="M57 38H80L78 49Q101 56 79 85Q69 90 59 85Q38 56 60 49Z"
									fill={'url(#' + id + 'clay)'}
								/>
								<ellipse
									cx="68"
									cy="38"
									rx="13"
									ry="3.4"
									fill="#652c19"
									stroke="#e7945b"
									strokeWidth="3"
								/>
								<path
									d="M51 60Q69 65 87 60M51 67Q69 72 87 67"
									stroke="#82391c"
									strokeWidth="3"
									fill="none"
								/>
							</g>
						)}
						{shepherd && (
							<path
								fill="#fff2cf"
								d="M37 69Q34 57 45 55Q47 46 57 50Q64 42 71 53Q83 55 78 67Q84 80 66 79L43 79Z"
							/>
						)}
						<path
							d="M30 54L36 77Q37 84 52 83L71 79Q79 77 79 71L76 68 70 72 68 70 63 74 45 72 43 54Z"
							fill={skin}
						/>
						<path d="M27 41Q36 31 45 45L48 61 28 66Z" fill={robe} />
						<path d="M29 62L46 58" stroke={linen} strokeWidth="3" />
						{farmer && (
							<g>
								<path fill="#c7d2cc" d="M75 77Q106 92 97 58Q115 92 76 83Z" />
								<path d="M75 80L60 58" stroke={leather} strokeWidth="5" />
							</g>
						)}
					</g>
				</g>
			</g>
		</svg>
	)
}
