import { getIconComponent } from '@/app/lib/get-icon';
import {
	Sidebar,
	SidebarContent,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
} from '../ui/sidebar'
import { Link, useLocation } from 'react-router-dom'
import { Zap } from 'lucide-react'

export function AppSidebar() {
	const location = useLocation();

	const mainMenuItems = [
		{
			title: "AI Activity",
			url: "/dashboard",
			icon: "Activity",
			description: "Live system metrics"
		},
		{
			title: "Ethical Metrics",
			url: "/dashboard/ethics",
			icon: "ShieldCheck",
			description: "Safety & compliance"
		},
		{
			title: "Innovation",
			url: "/dashboard/innovation",
			icon: "Sparkles",
			description: "Research pipeline"
		},
		{
			title: "Global Footprint",
			url: "/dashboard/global-footprint",
			icon: "Globe2",
			description: "Infrastructure map"
		},
		{
			title: "System Logs",
			url: "/dashboard/logs",
			icon: "ScrollText",
			description: "Audit trail"
		},
	]

	const toolMenuItems = [
		{
			title: "Data Explorer",
			url: "/dashboard/data-explorer",
			icon: "Database",
			description: "Model registry"
		},
		{
			title: "Charts Docs",
			url: "/dashboard/docs/charts",
			icon: "BookOpen",
			description: "Visual reference"
		},
		{
			title: "Profile",
			url: "/dashboard/profile",
			icon: "UserCircle2",
			description: "Account settings"
		},
	]

	const renderMenuItem = (item: typeof mainMenuItems[0]) => {
		const Icon = getIconComponent(item.icon)
		const isActive = location.pathname === item.url

		return (
			<SidebarMenuItem key={item.title}>
				<SidebarMenuButton
					asChild
					isActive={isActive}
					tooltip={item.title}
					className={`
						group relative mb-1 transition-all duration-200
						hover:bg-primary/10 hover:text-foreground
						${isActive
							? 'bg-gradient-to-r from-primary/20 to-primary/10 text-foreground border-l-2 border-primary shadow-lg shadow-primary/20'
							: 'text-muted-foreground hover:text-foreground'
						}
					`}
				>
					<Link to={item.url} className="flex items-center gap-3 px-3 py-2.5">
						<Icon className={`!size-5 transition-all ${isActive ? 'text-primary' : 'group-hover:text-primary'}`} strokeWidth={2} />
						<span className="font-medium">{item.title}</span>
						{isActive && (
							<Zap className="ml-auto h-3 w-3 text-primary animate-pulse" />
						)}
					</Link>
				</SidebarMenuButton>
			</SidebarMenuItem>
		)
	}

	return (
		<Sidebar collapsible="icon" className="gap-0 border-r border-primary/20 bg-gradient-to-b from-sidebar via-sidebar to-sidebar/95">
			<SidebarContent className="gap-0">
				<SidebarHeader className="p-4 border-b border-primary/20">
					<div className="flex items-center gap-3 group">
						<div className="relative">
							<div className="size-10 bg-gradient-to-br from-primary via-primary to-secondary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg shadow-primary/50">
								IO
							</div>
							<div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-sidebar animate-pulse" />
						</div>
						<div className="flex flex-col">
							<span className="font-bold text-lg bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
								InsightOS
							</span>
							<span className="text-[10px] text-muted-foreground uppercase tracking-wider">
								v2.1.0
							</span>
						</div>
					</div>
				</SidebarHeader>

				{/* Main Navigation */}
				<SidebarGroup>
					<SidebarGroupLabel className="px-5 py-2 text-xs text-muted-foreground uppercase tracking-wider">
						Dashboard
					</SidebarGroupLabel>
					<SidebarMenu className="px-2">
						{mainMenuItems.map(renderMenuItem)}
					</SidebarMenu>
				</SidebarGroup>

				{/* Tools Section */}
				<SidebarGroup>
					<SidebarGroupLabel className="px-5 py-2 text-xs text-muted-foreground uppercase tracking-wider">
						Tools
					</SidebarGroupLabel>
					<SidebarMenu className="px-2">
						{toolMenuItems.map(renderMenuItem)}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter className="p-4 border-t border-primary/20">
				<div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20">
					<div className="flex-1">
						<p className="text-xs font-medium text-foreground/80">System Health</p>
						<div className="flex items-center gap-1 mt-1">
							<div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
								<div className="h-full w-[94%] bg-gradient-to-r from-green-500 to-primary rounded-full" />
							</div>
							<span className="text-[10px] text-muted-foreground">94%</span>
						</div>
					</div>
				</div>
			</SidebarFooter>
		</Sidebar>
	)
}
