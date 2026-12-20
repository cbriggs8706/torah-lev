import { useId } from 'react'
import './landscape.css'

const times = {
	clear: ['#399cb2', '#fff1c0', '#879895', '#588164'],
	dawn: ['#768bbc', '#ffcf91', '#ae7981', '#845854'],
	noon: ['#468fb2', '#ffedc2', '#ceb184', '#bc7442'],
	dusk: ['#514d88', '#ffab67', '#a65758', '#65455c'],
}
const skylines: Record<string, keyof typeof times> = {
	'Salt Sea': 'dawn',
	Jericho: 'noon',
	Beersheba: 'noon',
	Hebron: 'dawn',
	'Shepherd camp': 'dusk',
	Bethel: 'dawn',
}
const series = (count: number) => Array.from({ length: count }, (_, i) => i)

export function Landscape({ town }: { town: string }) {
	const key = 'vista' + useId().replaceAll(':', '')
	const ref = (s: string) => '#' + key + s
	const paint = (s: string) => 'url(' + ref(s) + ')'
	const period = skylines[town] || 'clear'
	const [blue, haze, far, near] = times[period]
	const salt = town === 'Salt Sea',
		lake = town === 'Kinneret',
		river = town === 'Jordan ford',
		oasis = town === 'Jericho',
		well = town === 'Beersheba'
	const camp = town === 'Shepherd camp',
		wine = town === 'Hebron',
		grain = town === 'Bethlehem',
		shrine = town === 'Shiloh',
		saddle = town === 'Shechem',
		stones = town === 'Bethel'
	const dry = well || salt || oasis
	const sun = lake || stones || shrine ? 121 : 312
	function place(name: string, x: number, y: number, scale = 1, index = 0) {
		return (
			<use
				key={name + index}
				href={ref(name)}
				transform={`translate(${x} ${y}) scale(${scale})`}
			/>
		)
	}
	const gradients = {
		sky: [blue, haze],
		water: [salt ? '#24899f' : '#388c9d', '#b5e7c7'],
		stone: ['#fff0bc', '#c78e55'],
		trail: ['#f3ca82', '#c38944'],
		slope: dry
			? ['#edbf72', '#c77a44']
			: camp
				? ['#bd8c50', '#604846']
				: ['#bfbd60', '#5b763e'],
		green: ['#92a54c', '#30583a'],
		shadow: ['#59372b', '#9f5432'],
	}
	return (
		<svg
			className="eretz-landscape"
			aria-hidden="true"
			width="100%"
			height="100%"
			viewBox="0 0 500 300"
			preserveAspectRatio="xMidYMid slice"
		>
			<defs>
				{Object.entries(gradients).map(([name, [a, b]]) => (
					<linearGradient id={key + name} key={name} x2="0" y2="1">
						<stop stopColor={a} />
						<stop offset="1" stopColor={b} />
					</linearGradient>
				))}
				<radialGradient id={key + 'sun'}>
					<stop stopColor="#fff6b3" stopOpacity=".95" />
					<stop offset="1" stopColor="#ffd36a" stopOpacity="0" />
				</radialGradient>
				<g id={key + 'house'}>
					<path d="M-16 0V-19H6V0" fill={paint('stone')} />
					<path d="M6 0V-19L17 -24V-6Z" fill="#9b613b" />
					<path d="M-17 -19L-6 -25H18L6 -19Z" fill="#fff5c4" />
					<path d="M-18 -16H7L18 -21V-24L6 -19H-18Z" fill="#d89854" />
					<path
						fill="#573427"
						d="M-12 0V-10H-6V0ZM-2 -12H2V-8H-2ZM10 -11L14 -13V-9L10 -7Z"
					/>
					<path stroke="#ac7142" d="M-14 -4H-12M1 -4H6M-10 -13H-6" />
				</g>
				<g id={key + 'tree'}>
					<path
						d="M-4 1Q2 -14 -2 -28L-17 -44 -3 -36 5 -57 3 -28 19 -40 5 -18 4 0Z"
						fill="#65412c"
					/>
					<path
						d="M-3 -26L-13 -37M0 -1L3 -21"
						fill="none"
						stroke="#b38650"
						strokeWidth="2"
					/>
					{[-16, 3, 18, -4].map((x, i) => (
						<g key={x} transform={`translate(${x} ${[-43, -54, -38, -36][i]})`}>
							<path
								fill={i % 2 ? '#375e40' : '#526e39'}
								d="M-17 0Q-18 -13 -5 -12Q4 -23 14 -11Q25 -4 15 7Q4 17 -4 9Q-21 12 -17 0Z"
							/>
							<path
								fill="#93a451"
								d="M-15 -2Q-15 -12 -5 -11Q6 -21 14 -9L4 -10 0 -4 -5 -6Z"
							/>
						</g>
					))}
				</g>
				<g id={key + 'palm'}>
					<path d="M-6 0Q2 -46 -6 -104H0Q12 -46 6 0Z" fill="#82512c" />
					{series(14).map((i) => (
						<path
							key={i}
							stroke="#c98948"
							strokeWidth="2"
							d={`M${-3 + (i % 3)} ${-6 * i - 5}l7 -3`}
						/>
					))}
					<g className="fronds">
						{[-1, 1].map((side) => (
							<g key={side} transform={`translate(-3 -95) scale(${side} 1)`}>
								{[-56, -22, 9, 32, 58].map((a, i) => (
									<path
										key={a}
										transform={`rotate(${a})`}
										fill={
											['#829640', '#a4ae45', '#637e31', '#395a28', '#25492f'][i]
										}
										d="M0 0Q29 -31 57 7L42 -2 45 2 31 -5 34 0 22 -4 20 0 13 -3Z"
									/>
								))}
								<ellipse cx="6" cy="10" rx="4" ry="9" fill="#ae5520" />
							</g>
						))}
					</g>
				</g>
				<g id={key + 'tent'}>
					<path fill="#6c3a2a" d="M-60 0L-29 -41 27 -47 76 -6Z" />
					<path fill="#bd6940" d="M-29 -41L27 -47 66 -10 5 -5Z" />
					<path
						d="M-17 -42L15 -6M14 -45L50 -9"
						stroke="#ffca7d"
						strokeWidth="4"
					/>
					<path d="M-45 0L-28 -31 -8 -2Z" fill="#361d20" />
					<path
						stroke="#6a4733"
						strokeWidth="2"
						d="M-29 -45V1M27 -53L87 -3M-29 -42L-80 0"
					/>
				</g>
				<g id={key + 'grass'}>
					<path
						fill="#50692f"
						d="M0 0L-15 -21 -4 -11 -8 -33 2 -9 14 -27 8 -10 20 -14 6 0Z"
					/>
					<path fill="#c5b94d" d="M0 0L-8 -16 1 -6 5 -22 4 -2Z" />
				</g>
				<g id={key + 'wheat'}>
					<path stroke="#b57125" strokeWidth="2" d="M0 0L-2 -50" />
					{series(5).map((i) => (
						<path
							key={i}
							fill="#ffd669"
							stroke="#aa6024"
							strokeWidth=".8"
							transform={`translate(-2 ${-64 + i * 5})`}
							d="M0 9Q-7 7 -7 0L0 6Q2 1 7 -1Q6 6 0 9Z"
						/>
					))}
					<path d="M0 -5Q-16 -10 -13 -30M0 -11Q12 -14 13 -32" fill="#dda134" />
				</g>
			</defs>
			<path fill={paint('sky')} d="M0 0H500V129H0Z" />
			<circle cx={sun} cy="64" r="82" fill={paint('sun')} />
			<circle cx={sun} cy="64" r={camp ? 29 : 20} fill="#fff5bb" />
			<g className="vista-clouds" fill="#fff7df" opacity=".58">
				<path d="M-50 51Q22 48 42 37Q56 31 70 39Q77 25 106 35Q115 46 163 46Z" />
				<path d="M252 27Q303 25 333 14Q351 8 368 20Q414 22 454 21Z" />
			</g>
			<path
				fill={far}
				d="M0 85L66 60 116 79 139 78 188 94 225 73 264 86 302 74 326 80 403 54 469 75 500 68V151H0Z"
			/>
			<path
				opacity=".42"
				fill={haze}
				d="M17 91L66 60 116 79 76 73 53 89ZM308 97L403 54 365 83 354 79Z"
			/>
			<path
				fill={near}
				d={
					saddle
						? 'M0 42L74 28 135 55 207 121 249 137 301 111 391 47 468 18 500 23V165H0Z'
						: 'M0 80Q98 80 193 110L274 95 338 100 428 69 500 91V175H0Z'
				}
			/>
			<path
				fill={dry ? '#dc975e' : '#79904c'}
				opacity=".74"
				d={
					saddle
						? 'M0 50L74 28 18 92 100 74 166 116 234 150H0ZM500 29L410 59 356 114 318 123 283 147 500 103Z'
						: 'M0 87L90 98 170 125H0ZM500 83L421 74 345 115 500 121Z'
				}
			/>
			<path
				fill={paint('slope')}
				d="M0 127Q80 103 175 131Q246 151 326 126Q397 98 500 111V300H0Z"
			/>
			{lake || salt ? (
				<g>
					<path
						fill={paint('water')}
						d="M0 116Q159 111 274 118Q406 117 500 112V223H0Z"
					/>
					<g
						className="vista-glitter"
						stroke="#fff2c1"
						strokeWidth="2.6"
						strokeLinecap="round"
					>
						{series(32).map((i) => (
							<path
								key={i}
								d={`M${(i * 133) % 490} ${122 + ((i * 37) % 69)}h${6 + (i % 19)}`}
							/>
						))}
					</g>
					{lake ? (
						<g className="vista-boat" transform="translate(272 157)">
							<path d="M-62 -5Q-10 3 59 -8L42 11H-44Z" fill={paint('shadow')} />
							<path
								d="M-56 -3Q-17 6 49 -3"
								stroke="#d49545"
								strokeWidth="3"
								fill="none"
							/>
							<path
								d="M-4 0V-90M-47 -70L40 -81"
								stroke="#57362d"
								strokeWidth="3"
							/>
							<path
								fill="#fff2c4"
								d="M-43 -68L37 -79Q20 -49 36 -18L-37 -13Q-53 -47 -43 -68Z"
							/>
							<path
								fill="#d49c59"
								d="M-31 -69L-24 -70Q-35 -41 -20 -15L-27 -14Q-41 -40 -31 -69Z"
							/>
							<path
								stroke="#503533"
								fill="none"
								d="M-4 -87L-47 -5M-4 -87L51 -6"
							/>
						</g>
					) : (
						<g fill="#ffeacb">
							<path d="M0 147L117 156 41 158 105 169 0 173ZM261 182L410 146 500 149 500 188Z" />
						</g>
					)}
				</g>
			) : river ? (
				<g>
					<path
						d="M203 119Q377 130 228 154Q158 163 234 176L500 175V260Q294 218 177 194Q47 154 247 144Q308 133 203 119Z"
						fill={paint('water')}
					/>
					{series(7).map((i) => (
						<ellipse
							key={i}
							cx={218 + i * 23}
							cy={174 + i * 4}
							rx={11 + i}
							ry="5"
							fill="#897459"
							stroke="#d8ba89"
							strokeWidth="2"
						/>
					))}
				</g>
			) : (
				<g>
					{series(5).map((i) => (
						<path
							key={i}
							fill="none"
							d={`M0 ${125 + i * 11}Q131 ${104 + i * 12} 210 ${152 + i * 8}T500 ${111 + i * 17}`}
							stroke={grain ? '#edb735' : dry ? '#f3bb6e' : '#97a44b'}
							strokeWidth="8"
						/>
					))}
				</g>
			)}
			{!lake && !salt && !camp && !river && !well && (
				<g
					transform={`translate(${saddle ? 246 : shrine ? 370 : 248} ${saddle ? 146 : 125}) scale(${shrine ? 0.55 : saddle ? 0.85 : 1})`}
				>
					<path
						d="M-130 22Q-119 -11 -39 -23Q33 -40 116 5L69 18L-43 20Z"
						fill={dry ? '#cc8246' : '#798441'}
					/>
					<path d="M-80 13Q-25 -2 71 6L55 14Z" fill="#6a4225" opacity=".62" />
					{series(oasis ? 19 : 14).map((i) =>
						place(
							'house',
							((i * 37) % 137) - 66,
							-17 + Math.floor(i / 5) * 12 + ((i * 7) % 5),
							0.56 + (i % 3) * 0.17,
							i,
						),
					)}
					{oasis && (
						<path
							d="M-92 14V-8H-83V-2H-75V-8H-66V-2H71V-8H87V15H8V2H-5V14Z"
							fill={paint('stone')}
						/>
					)}
				</g>
			)}
			<path
				fill={paint('slope')}
				d="M0 164Q82 175 136 190Q192 208 284 193Q427 168 500 145V300H0Z"
			/>
			<path
				fill={paint('trail')}
				d={
					lake || salt || river
						? 'M0 234Q110 220 189 209Q251 200 272 197Q319 198 269 216Q146 245 439 300H0Z'
						: 'M0 237Q69 220 203 205Q291 194 244 185Q213 174 223 143L235 143Q221 173 267 180Q359 199 265 219Q146 245 439 300H0Z'
				}
			/>
			<path
				fill="#ffdf95"
				opacity=".6"
				d="M35 239Q131 218 233 208Q127 233 96 240Q81 246 160 259Q40 254 35 239Z"
			/>
			{series(48).map((i) => (
				<ellipse
					key={i}
					cx={(i * 107) % 500}
					cy={221 + ((i * 23) % 82)}
					rx={1 + (i % 5)}
					ry={1 + (i % 2)}
					opacity=".45"
					fill={i % 3 ? '#9a5f31' : '#fff4c9'}
				/>
			))}
			{oasis && (
				<>
					<ellipse cx="347" cy="185" rx="104" ry="21" fill={paint('water')} />
					{place('palm', 308, 178, 0.95)}
					{place('palm', 423, 176, 1.35)}
				</>
			)}
			{well && (
				<g transform="translate(275 195)">
					<path fill="#512f21" d="M-44 -33H44V-22H-44Z" />
					{series(3).map((i) => (
						<g key={i} transform={`translate(0 ${-11 * i})`}>
							<rect
								x="-47"
								y="-7"
								width="94"
								height="12"
								rx="4"
								fill={paint('stone')}
								stroke="#986337"
							/>{' '}
							<path
								d={i % 2 ? 'M-20 -7V5M14 -7V5' : 'M-31 -7V5M1 -7V5M31 -7V5'}
								stroke="#a16c3f"
							/>
						</g>
					))}
					<path
						d="M-40 -29V-92M40 -29V-92M-53 -84H57"
						stroke="#704021"
						strokeWidth="7"
					/>
					<path d="M0 -84V-48" stroke="#a96f30" strokeWidth="3" />
					<path fill="#ae542c" d="M-9 -53H9L7 -37H-6Z" />
				</g>
			)}
			{shrine && (
				<g transform="translate(261 163)">
					<path d="M-76 0V-42L-32 -66 59 -56 77 -18V0Z" fill="#8d3a31" />
					<path d="M-76 -42L-32 -66 66 -57 23 -36Z" fill="#df9f5b" />
					<path d="M-75 0V-42L23 -36V0Z" fill="#fff2cc" />
					{series(8).map((i) => (
						<path
							key={i}
							d={`M${-75 + i * 14} ${-42 + i}V0`}
							stroke="#be8540"
							strokeWidth="2"
						/>
					))}
					<path d="M-98 15V-8H92V14Z" fill="#eac699" />
					{series(11).map((i) => (
						<path
							key={i}
							d={`M${-98 + i * 19} -12V16`}
							stroke="#805738"
							strokeWidth="3"
						/>
					))}
				</g>
			)}
			{camp && (
				<>
					{place('tent', 327, 141, 0.65)}
					{place('tent', 241, 177, 1.2)}
					{place('tent', 439, 175, 0.93)}
					{series(19).map((i) => (
						<circle
							key={i}
							fill="#fff6ce"
							cx={(i * 133) % 500}
							cy={4 + ((i * 17) % 50)}
							r={0.6 + (i % 2)}
						/>
					))}
					<path fill="#693523" d="M216 247L277 241 264 251H220Z" />
					<path
						className="vista-fire"
						d="M232 245Q219 236 237 218L237 230Q252 215 245 201Q267 220 258 245Z"
						fill="#ff8035"
					/>
					<path d="M239 247L247 225 253 247Z" fill="#ffe66f" />
				</>
			)}
			{stones && (
				<g stroke="#85533a" strokeWidth="2">
					{series(6).map((i) => (
						<path
							key={i}
							fill={paint('stone')}
							transform={`translate(${240 + (i % 3) * 28} ${184 - Math.floor(i / 3) * 13})`}
							d="M-16 0L-10 -15H9L17 0Z"
						/>
					))}
					<path
						fill={paint('stone')}
						d="M252 157L260 91 274 80 284 88 281 157Z"
					/>
				</g>
			)}
			{salt &&
				[
					[-15, 246, 1.1],
					[284, 217, 0.85],
					[351, 216, 1.15],
					[461, 205, 0.9],
					[36, 251, 1],
				].map(([x, y, s], i) => (
					<g key={i} transform={`translate(${x} ${y})scale(${s})`}>
						<path d="M-69 0L-15 -49 3 -58 64 0Z" fill="#fff6e3" />
						<path d="M3 -58L64 0H-8L2 -17 -5 -21Z" fill="#d8ced0" />
					</g>
				))}
			{wine &&
				series(3).map((i) => (
					<g key={i} transform={`translate(0 ${145 + i * 23})`}>
						<path stroke="#603e22" strokeWidth="3" d="M200 0H500" />
						{series(10).map((n) => (
							<ellipse
								key={n}
								cx={210 + 32 * n}
								cy="0"
								rx="23"
								ry="10"
								fill={paint('green')}
							/>
						))}
					</g>
				))}
			{!salt && (
				<>
					{place(oasis ? 'palm' : 'tree', 26, 202, oasis ? 1.95 : 2.85)}
					{place(oasis ? 'palm' : 'tree', 78, 177, oasis ? 1.22 : 1.32)}
					{!lake && place(well ? 'palm' : 'tree', 476, 211, 2.28)}
				</>
			)}
			{!dry &&
				series(15).map((i) =>
					place(
						'grass',
						((i * 47) % 167) + (i % 2 ? 339 : -48),
						285 + (i % 6) * 4,
						0.65 + (i % 4) * 0.41,
						i,
					),
				)}
			{grain &&
				series(26).map((i) => (
					<g
						key={i}
						transform={`translate(${((i * 47) % 130) + (i % 2 ? 375 : -20)} 308) rotate(${((i * 37) % 26) - 13})`}
					>
						{place('wheat', 0, 0, 1 + (i % 5) * 0.22)}
					</g>
				))}
			{wine && (
				<g transform="translate(51 182)">
					<path
						d="M0 0L-34 13 -24 -4 -54 -18 -20 -24 -31 -42 0 -36 26 -56 31 -21 65 -27 50 -9 74 6 26 14Z"
						fill={paint('green')}
					/>
					{series(5).map((i) =>
						series(5 - i).map((j) => (
							<circle
								key={i + '-' + j}
								cx={j * 13 + i * 7 - 21}
								cy={i * 12 + 9}
								r="8"
								fill={j % 2 ? '#824074' : '#602b62'}
								stroke="#b57086"
								strokeWidth="1.5"
							/>
						)),
					)}
				</g>
			)}
			{river &&
				[0, 1, 2, 3, 4, 5].map((i) =>
					place('grass', i * 17 + 15, 245 + i * 9, i * 0.18 + 1, i),
				)}
			<g
				className="vista-birds"
				fill="none"
				stroke="#5b4335"
				strokeWidth="2.5"
				strokeLinecap="round"
			>
				<path d="M164 37Q170 35 173 41Q177 34 184 34M187 49Q192 47 195 52Q198 46 203 46M207 25Q214 24 216 29Q220 21 228 21" />
			</g>
		</svg>
	)
}
