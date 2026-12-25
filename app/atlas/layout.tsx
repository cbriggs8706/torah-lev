import SidebarServer from '@/components/sidebar-server'
import MobileHeader from '@/components/mobile-header'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

export default function AtlasLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<SidebarProvider className="min-h-dvh">
			<SidebarServer />
			<SidebarInset className="h-dvh min-h-0 min-w-0 overflow-hidden bg-sidebar">
				<MobileHeader />
				<div className="relative min-h-0 flex-1">{children}</div>
			</SidebarInset>
		</SidebarProvider>
	)
}
