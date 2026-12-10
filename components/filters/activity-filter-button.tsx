import Image from 'next/image'
import { cn } from '@/lib/utils'

export default function ActivityFilterButton({ open, controls, onToggle }: {
	open: boolean
	controls?: string
	onToggle: () => void
}) {
	return (
		<button
			type="button"
			onClick={onToggle}
			aria-expanded={open}
			aria-controls={controls}
			className={cn(
				'flex items-center justify-center gap-4 rounded-2xl px-4 py-2 shadow transition',
				open ? 'bg-sky-600 text-white' : 'bg-gray-200 text-slate-800',
			)}
		>
			<Image src="/books-svgrepo-com.svg" alt="" width={30} height={30} />
			{open ? 'Hide Filters' : 'Show Filters'}
		</button>
	)
}
