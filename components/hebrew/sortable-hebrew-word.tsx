'use client'

import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '@/lib/utils'

export default function SortableHebrewWord({ word, selected, onSelect }: {
	word: { id: number; hebrew: string }
	selected: boolean
	onSelect: () => void
}) {
	const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: word.id })

	return (
		<button
			ref={setNodeRef}
			{...attributes}
			{...listeners}
			type="button"
			aria-pressed={selected}
			onClick={onSelect}
			style={{ transform: CSS.Translate.toString(transform) }}
			className={cn(
				'relative min-h-12 touch-none rounded-lg border-2 bg-white px-4 py-2 text-2xl leading-relaxed text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700',
				selected ? 'border-sky-700 bg-sky-50' : 'border-slate-300',
				isDragging && 'z-10 shadow-lg',
			)}
		>
			<bdi lang="he" dir="rtl" className="font-cardo">{word.hebrew}</bdi>
		</button>
	)
}
