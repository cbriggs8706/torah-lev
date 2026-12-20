import { Check, Flag, Navigation } from 'lucide-react'
import './atlas.css'

// Schematic north-up positions, with room for separate touch targets.
const stops = [
	['Kinneret', 226, 44],
	['Shechem', 174, 121],
	['Shiloh', 175, 175],
	['Jordan ford', 219, 207, true],
	['Bethel', 158, 229],
	['Jericho', 204, 261, true],
	['Bethlehem', 144, 304],
	['Shepherd camp', 178, 318, true],
	['Hebron', 127, 364],
	['Salt Sea', 211, 376, true],
	['Beersheba', 108, 431],
] as const

const coast =
	'M122 -4Q111 13 110 27T94 51Q121 67 98 76L96 99Q89 135 86 167T63 254Q47 314 -5 381'
const roads = [
	'M108 431Q114 424 109 403T127 364C149 342 130 333 144 304Q161 281 149 267T158 229Q170 216 163 199T175 175C185 155 161 137 174 121C182 101 203 101 207 76L226 44',
	'M144 304Q160 323 178 318C185 302 197 317 203 295L204 261Q193 240 219 207',
	'M158 229Q166 249 178 245T204 261',
	'M127 364Q158 354 175 376T211 376',
	'M174 121Q202 145 192 164T219 207',
]
const hills = [
	[136, 12],
	[158, 22],
	[188, 10],
	[149, 74],
	[170, 66],
	[183, 83],
	[273, 33],
	[289, 51],
	[258, 79],
	[277, 88],
	[239, 127],
	[267, 139],
	[285, 133],
	[236, 157],
	[117, 253],
	[137, 256],
	[80, 340],
	[98, 329],
	[69, 360],
	[285, 285],
	[296, 294],
	[278, 339],
	[253, 405],
	[279, 416],
	[166, 430],
]
const trees = [
	[123, 64],
	[126, 84],
	[138, 92],
	[191, 145],
	[117, 147],
	[125, 150],
	[89, 218],
	[78, 276],
	[90, 281],
	[120, 278],
	[60, 308],
	[50, 323],
	[144, 392],
	[177, 355],
	[199, 337],
	[45, 380],
	[61, 384],
]

function Landscape() {
	return (
		<svg aria-hidden="true" className="atlasArt" viewBox="0 0 320 468">
			<defs>
				<pattern
					id="atlasSwells"
					width="26"
					height="18"
					patternUnits="userSpaceOnUse"
				>
					<path
						d="M0 3q6 4 13 0M13 12q6 4 13 0"
						fill="none"
						stroke="#f6f2c3"
						strokeOpacity=".25"
					/>
				</pattern>
			</defs>
			<path
				d={coast + 'H-5V-4Z'}
				fill="#438a87"
				stroke="#faefd0"
				strokeWidth="5"
			/>
			<path d={coast + 'H-5V-4Z'} fill="url(#atlasSwells)" stroke="#347976" />
			<path
				d="M133 12 C187 44 167 74 107 194S145 343 54 390"
				fill="none"
				stroke="#909246"
				strokeWidth="41"
				opacity=".12"
			/>
			<g fill="#377d81" stroke="#397779" strokeLinejoin="round">
				<path
					d="M244 -3Q239 8 243 21M238 69Q241 78 231 86T227 109T218 125Q230 139 222 152T224 176Q219 181 223 192L219 207Q210 222 221 236T218 261L226 278Q221 286 224 298"
					fill="none"
					strokeWidth="2.8"
				/>
				<path d="M245 20Q264 21 254 42L248 62Q237 80 230 61C222 44 218 35 233 28Z" />
				<path d="M211 304Q214 291 232 298C251 304 236 331 234 350L220 392Q224 408 207 420C200 389 209 386 208 370L223 363L211 359L217 347Q211 326 211 304Z" />
			</g>
			<g strokeLinecap="round" strokeLinejoin="round">
				{hills.map(([x, y]) => (
					<g key={x + '-' + y} transform={`translate(${x} ${y})`}>
						<path
							d="M-12 7L-5 0 0 -9 6 0 13 6"
							fill="#f7d797"
							stroke="#ae7939"
						/>
						<path d="M0 -8L-2 2L2 0 4 5 12 6Z" fill="#bf8b51" />
					</g>
				))}
				{trees.map(([x, y]) => (
					<g key={x + '-' + y} transform={`translate(${x} ${y})`}>
						<path d="M0 3V-3" stroke="#734f29" strokeWidth="1.6" />
						<path d="M0 -12Q-7 -1 0 0Q6 -2 0 -12" fill="#637140" />
					</g>
				))}
				{roads.map((d) => (
					<g key={d} fill="none">
						<path d={d} stroke="#ffedbc" strokeWidth="5" />
						<path
							d={d}
							stroke="#855633"
							strokeWidth="1.8"
							strokeDasharray="3 4"
						/>
					</g>
				))}
			</g>
			<g
				fontFamily="Georgia,serif"
				fontStyle="italic"
				fontSize="13"
				fontWeight="normal"
				textAnchor="middle"
			>
				<text transform="translate(41 168) rotate(-74)" fill="#fff8db">
					Mediterranean Sea
				</text>
				<text transform="translate(244 129) rotate(-84)" fill="#195e60">
					Jordan
				</text>
				<text x="165" y="452" fill="#865526" letterSpacing="3">
					Negev
				</text>
			</g>
			<g transform="translate(43 52)" fill="#fff5cc" stroke="#fff5cc">
				<circle r="18" fill="none" strokeDasharray="1 2" />
				<path d="M-24 0L-4 -4 0 -25 4 -4 24 0 4 4 0 24 -4 4Z" />
				<path
					d="M0 -22V0H-20L-3 -3ZM0 21V0H20L3 3Z"
					fill="#164841"
					stroke="none"
				/>
				<text
					y="-30"
					stroke="none"
					textAnchor="middle"
					fontFamily="Georgia"
					fontSize="13"
				>
					N
				</text>
			</g>
		</svg>
	)
}

export function Atlas({
	town,
	goal,
	visited,
	choose,
}: {
	town: string
	goal: string
	visited: string[]
	choose: (t: string) => void
}) {
	return (
		<div className="atlas" dir="ltr">
			<div
				className="atlasMap"
				role="group"
				aria-label="Choose a stop in Israel"
			>
				<Landscape />
				{stops.map(([name, x, y, east]) => {
					const here = town === name
					const destination = goal === name
					const seen = visited.includes(name)
					const status = here
						? 'You are here'
						: destination
							? 'Destination'
							: seen
								? 'Visited'
								: 'Unvisited'
					return (
						<button
							key={name}
							type="button"
							className={
								'atlasStop' +
								(east ? ' atlasEast' : '') +
								(here ? ' atlasHere' : destination ? ' atlasGoal' : '')
							}
							style={{
								left: (x / 320) * 100 + '%',
								top: (y / 468) * 100 + '%',
							}}
							aria-current={here ? 'location' : undefined}
							aria-label={name + ', ' + status}
							onClick={() => choose(name)}
						>
							<span className="atlasLabel">
								<span className="atlasDot">
									{here ? (
										<Navigation />
									) : destination ? (
										<Flag />
									) : seen ? (
										<Check />
									) : null}
								</span>
								{name}
							</span>
						</button>
					)
				})}
			</div>
			<div className="atlasKey">
				<span>
					<Navigation /> Here
				</span>
				<span>
					<Flag /> Goal
				</span>
				<span>
					<Check /> Visited
				</span>
			</div>
		</div>
	)
}
