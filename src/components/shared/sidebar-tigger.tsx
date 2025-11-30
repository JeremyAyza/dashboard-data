import { useSidebarStore } from '@/features/dashboard/store/sidebar-store'
import { PanelLeft } from 'lucide-react'
import { Button } from '../ui/button'

export function SidebarTrigger({
	className,
	onClick,
	...props
}: React.ComponentProps<typeof Button>) {
	const { toggleSidebar } = useSidebarStore()

	return (
		<Button
			data-sidebar="trigger"
			data-slot="sidebar-trigger"
			className="size-7"
			variant="ghost"
			size="icon"
			onClick={(event) => {
				onClick?.(event)
				toggleSidebar()
			}}
			{...props}
		>
			<PanelLeft />
			<span className="sr-only">Toggle Sidebar</span>
		</Button>
	)
}
