import type { Stock } from './game'

export const care = {
	feed: { he: 'אֹכֶל', en: 'Feed', bit: 1 },
	water: { he: 'מַיִם', en: 'Water', bit: 2 },
	milk: { he: 'חָלָב', en: 'Milk', bit: 4 },
	shear: { he: 'צֶמֶר', en: 'Shear', bit: 4 },
}
export type Task = keyof typeof care
export function tasks(kind: string): Task[] {
	const list: Task[] = ['feed', 'water']
	if (kind === 'goat' || kind === 'cow') list.push('milk')
	if (kind === 'sheep') list.push('shear')
	return list
}
// Three bits per animal in stable lesson order, independent of prompt order.
export function has(mask: number, index: number, task: Task) {
	return Boolean(mask & (care[task].bit << (3 * index)))
}
export function finished(mask: number, index: number, kind: string) {
	return tasks(kind).every((t) => has(mask, index, t))
}
export function tend(stock: Stock, index: number, kind: string, task: Task) {
	if (!tasks(kind).includes(task) || has(stock.chores, index, task))
		return stock
	if (
		care[task].bit === 4 &&
		!(has(stock.chores, index, 'feed') && has(stock.chores, index, 'water'))
	)
		return stock
	const chores = stock.chores | (care[task].bit << (3 * index))
	return {
		...stock,
		chores,
		milk: stock.milk + Number(task === 'milk'),
		wool: stock.wool + Number(task === 'shear') * (stock.level >= 2 ? 2 : 1),
	}
}
