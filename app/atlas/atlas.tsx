'use client'
import dynamic from 'next/dynamic'
import Loading from './loading'
export default dynamic(() => import('./explorer'), {
	ssr: false,
	loading: Loading,
})
