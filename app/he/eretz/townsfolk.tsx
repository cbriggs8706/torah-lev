import type { CSSProperties } from 'react'
import { MessageCircleMore } from 'lucide-react'
import { Worker } from './worker'
import './townsfolk.css'

// Feet in panorama percentages. Independent lanes keep the talk targets apart.
type Lane = [number, number, number, number]
const paths: Record<string, Lane[]> = {
	'Shepherd camp': [
		[15, 83, 27, 70],
		[39, 68, 54, 65],
		[72, 85, 87, 72],
	],
	Jericho: [
		[14, 75, 26, 85],
		[44, 73, 56, 89],
		[74, 84, 88, 71],
	],
	'Salt Sea': [
		[15, 87, 27, 74],
		[43, 75, 54, 91],
		[72, 82, 86, 77],
	],
	Kinneret: [
		[13, 75, 28, 84],
		[44, 89, 56, 73],
		[73, 77, 87, 67],
	],
	Beersheba: [
		[13, 87, 26, 75],
		[42, 69, 55, 84],
		[73, 85, 86, 69],
	],
	Bethel: [
		[15, 82, 27, 73],
		[43, 87, 55, 70],
		[73, 74, 86, 86],
	],
	Shiloh: [
		[14, 85, 26, 75],
		[42, 76, 55, 87],
		[73, 81, 86, 68],
	],
	Shechem: [
		[15, 81, 27, 72],
		[43, 74, 55, 88],
		[73, 84, 86, 72],
	],
	Hebron: [
		[15, 90, 26, 74],
		[43, 76, 56, 87],
		[74, 83, 86, 75],
	],
	'Jordan ford': [
		[14, 75, 26, 87],
		[42, 84, 56, 74],
		[73, 83, 86, 77],
	],
}

const cast: Record<string, [string, string]> = {
	packer: ['shepherd', 'pack'],
	shepherd: ['baker', 'wool'],
	herder: ['shepherd', 'wool'],
	'spring keeper': ['potter', 'jar'],
	potter: ['shepherd', 'jar'],
	'salt gatherer': ['baker', 'salt'],
	porter: ['shepherd', 'salt'],
	fisher: ['shepherd', 'fish'],
	'net mender': ['baker', 'net'],
	spinner: ['baker', 'yarn'],
	'wood gatherer': ['shepherd', 'logs'],
	carpenter: ['baker', 'logs'],
	'oil presser': ['potter', 'oil'],
	'lamp maker': ['shepherd', 'lamp'],
	weaver: ['baker', 'cloth'],
	dyer: ['shepherd', 'cloth'],
	'vine grower': ['shepherd', 'grapes'],
	'fruit dryer': ['baker', 'grapes'],
	baker: ['shepherd', 'bread'],
	'water carrier': ['potter', 'jar'],
}
function cargo(item: string) {
	switch (item) {
		case 'salt':
			return <path fill="#fff8ec" d="M43 67L48 54 59 53 69 36 78 41 94 65Z" />
		case 'bread':
			return (
				<>
					<path fill="#ffc560" d="M44 68C45 35 92 33 94 68Z" />
					<path fill="none" d="M64 46L56 56M78 46L69 56" />
				</>
			)
		case 'grapes':
			return (
				<>
					<path
						fill="#547733"
						d="M71 61Q40 58 44 35Q66 32 71 52Q76 30 96 34Q96 56 71 61Z"
					/>
					{[0, 1, 2].map((i) => (
						<g
							key={i}
							transform={`translate(${i * 13 + 54} ${i === 1 ? 44 : 53})`}
							fill="#71346a"
							stroke="#432246"
						>
							<circle r="8" />
							<circle cx="8" cy="10" r="8" />
							<circle cx="-5" cy="11" r="8" />
							<circle cy="22" r="7" />
						</g>
					))}
				</>
			)
		case 'yarn':
		case 'wool':
			return (
				<>
					<path
						fill="#ffefd0"
						d="M45 69Q36 57 48 53Q43 39 60 42Q68 32 79 46Q96 44 93 62L86 71Z"
					/>
					{item === 'yarn' && (
						<path
							fill="none"
							stroke="#ad773d"
							d="M45 55L71 63 89 55M51 46L73 54 88 48"
						/>
					)}
				</>
			)
		case 'fish':
			return (
				<g transform="rotate(-23 72 58)">
					<path
						fill="#94cfd2"
						d="M39 58Q53 34 88 54L102 43V72L88 60Q53 79 39 58Z"
					/>
					<circle cx="51" cy="55" r="2" />
					<path d="M60 48Q67 55 61 66" fill="none" />
				</g>
			)
		case 'net':
			return (
				<g fill="none">
					<path fill="#547677" d="M46 51H96L99 113L69 91Z" />
					<path
						stroke="#efd795"
						d="M52 54L96 95M66 54L96 78M81 54L96 64M91 56L65 76M96 67L73 87M96 84L81 95M60 70L99 108"
					/>
				</g>
			)
		case 'logs':
			return (
				<g transform="rotate(-16 70 57)">
					{[0, 1, 2].map((i) => (
						<g key={i} transform={`translate(${45 + i * 4} ${45 + i * 10})`}>
							<rect width="53" height="11" rx="4" fill="#94512b" />
							<circle cx="50" cy="5" r="6" fill="#f7c77a" />
						</g>
					))}
				</g>
			)
		case 'cloth':
			return (
				<>
					<path fill="#a93824" d="M44 47H91L100 91H78L73 68H44Z" />
					<path
						stroke="#ffd482"
						strokeWidth="4"
						d="M46 54H81L88 89M79 82H99"
						fill="none"
					/>
				</>
			)
		case 'lamp':
			return (
				<>
					<path
						className="folk-flame"
						fill="#ffce34"
						d="M87 58Q75 47 90 32Q88 42 94 47Q96 55 87 58Z"
					/>
					<path fill="#bd6239" d="M47 58Q62 52 95 56L81 72H56Z" />
				</>
			)
		case 'jar':
			return (
				<path fill="#dd7641" d="M56 36H78L75 46Q100 57 79 82H55Q34 57 59 46Z" />
			)
		case 'pack':
			return (
				<path
					fill="#bc7842"
					d="M57 39L82 40 77 49Q101 58 86 77H51Q35 57 63 49Z"
				/>
			)
	}
}
function Goods({ item }: { item: string }) {
	if (item === 'staff') return null
	const basket = ['grapes', 'salt', 'wool', 'yarn', 'bread', 'fish'].includes(
		item,
	)
	return (
		<svg aria-hidden="true" viewBox="0 0 104 164" className="folk-goods">
			<g stroke="#56321b" strokeWidth="2" strokeLinejoin="round">
				{cargo(item)}
				{basket && (
					<>
						<path fill="#bb6b33" d="M40 62H99L88 81H51Z" />
						<path
							stroke="#ffd280"
							strokeWidth="3"
							d="M44 65H96M49 72H91M53 78H87"
						/>
					</>
				)}
				<path fill="#c97a46" d="M46 74L64 73 73 68Q83 73 76 78L49 84Z" />
			</g>
		</svg>
	)
}
type Person = { name: string; role: string }
export function Townsfolk({
	town,
	people,
	paused,
	select,
}: {
	town: string
	people: Person[]
	paused: boolean
	select: (i: number) => void
}) {
	const lanes = paths[town] || paths.Shechem
	return (
		<div className={'townsfolk' + (paused ? ' paused' : '')}>
			{people.slice(0, 3).map(({ name, role }, i) => {
				const [x, y, endX, endY] = lanes[i]
				const [figure, goods] =
					cast[role.toLowerCase()] ||
					(['Keziah', 'Hadassah', 'Michal', 'Zillah'].includes(name)
						? ['potter', 'jar']
						: ['shepherd', 'staff'])
				return (
					<button
						type="button"
						key={name}
						className={'local-person goods-' + goods}
						aria-label={'Talk to ' + name + ' the ' + role}
						onClick={() => select(i)}
						style={
							{
								'--x': x + '%',
								'--y': y + '%',
								'--end-x': endX + '%',
								'--end-y': endY + '%',
								'--time': [11, 13, 15][i] + 's',
								'--offset': [-1, -5, -10][i] + 's',
							} as CSSProperties
						}
					>
						<span className="folk-face">
							<span className="folk-walk">
								<Worker role={figure} working={false} />
							</span>
							<span className="folk-work">
								<Worker role={figure} working />
							</span>
							{figure !== 'potter' && <Goods item={goods} />}
						</span>
						<MessageCircleMore className="folk-talk" aria-hidden="true" />
					</button>
				)
			})}
		</div>
	)
}
