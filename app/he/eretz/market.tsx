import { useRef, useState } from 'react'
import { Pause, Play, Volume2 } from 'lucide-react'
import { Landscape } from './landscape'
import { Townsfolk } from './townsfolk'
import { locals } from './locals'
import { exchange, opens, type Offer } from './roads'
import type { Stock, Word } from './game'
import { shuffled } from './curriculum'

type Trading = { s: Stock; trade: (o: Offer) => void }
export function TradeButton({ s, o, trade }: { o: Offer } & Trading) {
	const valid = exchange(s, o) !== s
	const missing = Object.entries(o.cost).find(
		([k, value]) => s[k as keyof Stock] < value,
	)
	return (
		<div>
			<button className="primary" disabled={!valid} onClick={() => trade(o)}>
				{o.label}
			</button>
			{!valid && (
				<small>
					{missing
						? 'Bring ' +
							missing[1] +
							' ' +
							missing[0] +
							(missing[0] === 'wool'
								? ' from Flock or Beersheba'
								: missing[0] === 'salt'
									? ' from the Salt Sea'
									: '')
						: 'Unload goods at home first.'}
				</small>
			)}
		</div>
	)
}

export function Market({
	town,
	n,
	words,
	play,
	stop,
	sound,
	issue,
	s,
	deal,
	trade,
	pick,
}: Trading & {
	town: string
	n: number
	words: Record<number, Word>
	play: (w: Word) => void
	stop: () => void
	sound: boolean
	issue: string
	deal?: Offer
	pick: (n: number) => void
}) {
	const people = locals[town]
	const dialog = useRef<HTMLDialogElement>(null)
	const [paused, pause] = useState(false)
	const [chat, setChat] = useState<{
		index: number
		step: number
		choices: number[]
		help: boolean
		reply?: number
	}>()
	const person = chat && people[chat.index]
	const turn = chat && person?.turns[chat.step]
	function speak(index: number, step = 0) {
		const ids = people[index].turns[step]
		setChat({
			index,
			step,
			choices: shuffled(ids.slice(1)),
			help: ids.some((id) => (words[id].lesson ?? 1) > n),
		})
		dialog.current?.showModal()
		play(words[ids[0]])
	}
	const answered = turn && chat?.reply === turn[1]
	return (
		<>
			<div className="panorama">
				<Landscape town={town} />
				<Townsfolk
					town={town}
					people={people}
					paused={paused || !!chat}
					select={speak}
				/>
			</div>
			<div className="residentRow">
				{people.map((p, i) => (
					<button key={p.name} onClick={() => speak(i)}>
						<strong>{p.name}</strong>
						<small>{p.role}</small>
					</button>
				))}
			</div>
			<div className="roadNav">
				<span>Tap a resident to talk or trade</span>
				<button
					aria-label={paused ? 'Resume movement' : 'Pause movement'}
					onClick={() => pause(!paused)}
				>
					{paused ? <Play /> : <Pause />}
				</button>
			</div>
			<dialog
				className="localChat"
				ref={dialog}
				onClose={() => {
					stop()
					setChat(undefined)
				}}
			>
				{chat && person && turn && (
					<article>
						<div className="roadNav">
							<h2>
								{person.name} · {person.role}
							</h2>
							<button onClick={() => dialog.current?.close()}>Close</button>
						</div>
						<p>{person.context}</p>
						<button disabled={!sound} onClick={() => play(words[turn[0]])}>
							{sound && <Volume2 />}
							<b lang="he" dir="rtl">
								{words[turn[0]].he}
							</b>
						</button>
						{chat.help && <p>{words[turn[0]].en}</p>}
						<div className="roadNav">
							<strong>
								{answered ? 'Your reply' : 'Choose your reply'} ·{' '}
								{chat.step + 1}/{person.turns.length}
							</strong>
							<button onClick={() => setChat({ ...chat, help: !chat.help })}>
								{chat.help ? 'Hide English' : 'Show English'}
							</button>
						</div>
						{chat.choices.map((id) =>
							answered && id !== chat.reply ? null : (
								<button
									key={id}
									className="primary response"
									onClick={() => {
										play(words[id])
										setChat({ ...chat, reply: id })
									}}
								>
									<b lang="he" dir="rtl">
										{words[id].he}
									</b>
									{(chat.help || chat.reply === id) && (
										<span>{words[id].en}</span>
									)}
								</button>
							),
						)}
						<div role="status">
							{issue ||
								(chat.reply && !answered
									? 'Try another reply.'
									: answered && chat.step === person.turns.length - 1
										? 'Conversation complete'
										: '')}
						</div>
						{answered && chat.step + 1 < person.turns.length && (
							<button onClick={() => speak(chat.index, chat.step + 1)}>
								Continue talking →
							</button>
						)}
						<hr />
						{chat.index !== 0 ? (
							<button onClick={() => speak(0)}>
								Trade with {people[0].name} →
							</button>
						) : deal ? (
							<TradeButton s={s} o={deal} trade={trade} />
						) : n < opens[town] ? (
							<button onClick={() => pick(opens[town])}>
								Switch to Lesson {opens[town]} to trade
							</button>
						) : (
							<p>Your donkey already has the extra basket.</p>
						)}
					</article>
				)}
			</dialog>
		</>
	)
}
