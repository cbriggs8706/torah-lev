import type { Metadata } from 'next'
import {
	Nunito,
	Frank_Ruhl_Libre,
	Tinos,
	Cardo,
	Noto_Rashi_Hebrew,
	Suez_One,
	EB_Garamond,
	Eczar,
	Mansalva,
	Alegreya_SC,
	MonteCarlo,
	UnifrakturMaguntia,
	Reenie_Beanie,
} from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import { ExitModal } from '@/components/modals/exit-modal'
import { HeartsModal } from '@/components/modals/hearts-modal'
import { PracticeModal } from '@/components/modals/practice-modal'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import SessionProvider from '@/components/providers/session-provider'
import { LastSeenTracker } from '@/components/last-seen-tracker'

const frank = Frank_Ruhl_Libre({
	subsets: ['hebrew'],
	variable: '--font-frank',
	display: 'swap',
})
const tinos = Tinos({
	subsets: ['latin'],
	variable: '--font-tinos',
	weight: '400',
})
const font = Nunito({ subsets: ['latin'], variable: '--font-nunito' })
const cardo = Cardo({
	subsets: ['latin'],
	variable: '--font-cardo',
	weight: '400',
})
const rashi = Noto_Rashi_Hebrew({
	subsets: ['hebrew'],
	variable: '--font-rashi',
	weight: '400',
})
const suez = Suez_One({
	subsets: ['hebrew'],
	variable: '--font-suez',
	weight: '400',
})
const garamond = EB_Garamond({
	subsets: ['greek'],
	variable: '--font-garamond',
	weight: '400',
})
const eczar = Eczar({
	subsets: ['greek'],
	variable: '--font-eczar',
	weight: '400',
})
const manslava = Mansalva({
	subsets: ['greek'],
	variable: '--font-manslava',
	weight: '400',
})
const alegreya = Alegreya_SC({
	subsets: ['greek'],
	variable: '--font-alegreya',
	weight: '400',
})
const montecarlo = MonteCarlo({
	subsets: ['latin'],
	variable: '--font-montecarlo',
	weight: '400',
})
const maguntia = UnifrakturMaguntia({
	subsets: ['latin'],
	variable: '--font-maguntia',
	weight: '400',
})
const reeniebeanie = Reenie_Beanie({
	subsets: ['latin'],
	variable: '--font-reeniebeanie',
	weight: '400',
})

export const metadata: Metadata = {
	title: 'Torah Lev',
	description: 'Free Language Learning Made Fun With Comprehensible Input',
	icons: {
		icon: [
			{ url: '/favicon.ico?v=tav', type: 'image/x-icon' },
			{ url: '/favicon-16x16.png?v=tav', type: 'image/png', sizes: '16x16' },
			{ url: '/favicon-32x32.png?v=tav', type: 'image/png', sizes: '32x32' },
			{ url: '/favicon.svg?v=tav', type: 'image/svg+xml', sizes: 'any' },
		],
		apple: { url: '/apple-touch-icon.png?v=tav', sizes: '180x180' },
	},
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<SessionProvider>
			<html lang="en">
				<head>
					<Script
						src={`https://cdn.tiny.cloud/1/${process.env.NEXT_PUBLIC_TINYMCE_API_KEY}/tinymce/6/tinymce.min.js`}
						referrerPolicy="origin"
						strategy="afterInteractive"
					/>
					<Analytics />
				</head>
				<body
					className={`${font.variable} font-nunito ${frank.variable}  ${tinos.variable} ${cardo.variable} ${rashi.variable} ${suez.variable} ${garamond.variable} ${eczar.variable} ${manslava.variable} ${alegreya.variable} ${montecarlo.variable} ${maguntia.variable} ${reeniebeanie.variable}`}
				>
					<Toaster />
					<ExitModal />
					<HeartsModal />
					<PracticeModal />
					<LastSeenTracker />
					{children}
				</body>
			</html>
		</SessionProvider>
	)
}
