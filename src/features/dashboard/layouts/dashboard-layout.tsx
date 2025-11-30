import { AppSidebar } from '@/components/shared/app-sidebar'
import { DevDataViewer } from '@/components/shared/dev-data-viewer'
import { Header } from '@/components/shared/header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { Outlet } from 'react-router-dom'

export function DashboardLayout() {
	return (
		<SidebarProvider>
			<DevDataViewer />
			<AppSidebar />
			<div className="flex-1 flex flex-col overflow-hidden">
				<Header />
				<main className="flex-1 overflow-y-auto p-6">
					<Outlet />
				</main>
			</div>

		</SidebarProvider>
	)
}
