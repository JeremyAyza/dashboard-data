'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { useLogoutMutation } from '@/features/auth/hooks/use-logout-mutation'
import { Bell, Search, User, LogOut, Settings, ChevronDown } from 'lucide-react'
import { SidebarTrigger } from '../ui/sidebar'
import { Badge } from '../ui/badge'

export function Header() {
	const { mutate } = useLogoutMutation()

	return (
		<header className="sticky top-0 z-50 flex h-16 items-center justify-between gap-6 border-b border-primary/20 bg-gradient-to-r from-background via-background to-background/95 px-6 backdrop-blur-xl">
			{/* Left Section */}
			<div className="flex items-center gap-4">
				<SidebarTrigger />

				{/* System Status Badge */}
				<div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
					<div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
					<span className="text-xs font-medium text-foreground/80">All Systems Operational</span>
				</div>
			</div>

			{/* Center - Search */}
			<div className="flex-1 max-w-2xl">
				<div className="relative group">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
					<Input
						placeholder="Search nodes, models, logs..."
						className="pl-10 bg-card/50 border-primary/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
					/>
					<kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-primary/20 bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
						<span className="text-xs">⌘</span>K
					</kbd>
				</div>
			</div>

			{/* Right Section */}
			<div className="flex items-center gap-3">
				{/* Notifications */}
				<Button
					variant="ghost"
					size="sm"
					className="relative hover:bg-primary/10 hover:text-primary transition-all"
				>
					<Bell className="h-4 w-4" />
					<Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-destructive text-[10px] border-2 border-background">
						3
					</Badge>
				</Button>

				{/* Settings */}
				<Button
					variant="ghost"
					size="sm"
					className="hover:bg-primary/10 hover:text-primary transition-all"
				>
					<Settings className="h-4 w-4" />
				</Button>

				{/* Divider */}
				<div className="h-8 w-px bg-border/50" />

				{/* User Menu */}
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button
							variant="ghost"
							className="flex items-center gap-2 hover:bg-primary/10 transition-all px-2"
						>
							<Avatar className="h-8 w-8 border-2 border-primary/30">
								<AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground font-semibold">
									IO
								</AvatarFallback>
							</Avatar>
							<div className="hidden lg:flex flex-col items-start">
								<span className="text-sm font-medium leading-none">Admin</span>
								<span className="text-xs text-muted-foreground">InsightOS</span>
							</div>
							<ChevronDown className="h-3 w-3 text-muted-foreground" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						className="w-56 bg-card/95 backdrop-blur-xl border-primary/20"
						align="end"
						forceMount
					>
						<div className="px-2 py-1.5">
							<p className="text-sm font-medium">Admin User</p>
							<p className="text-xs text-muted-foreground">admin@insightos.ai</p>
						</div>
						<DropdownMenuSeparator className="bg-primary/10" />
						<DropdownMenuItem className="hover:bg-primary/10 cursor-pointer">
							<User className="mr-2 h-4 w-4" />
							<span>Profile Settings</span>
						</DropdownMenuItem>
						<DropdownMenuItem className="hover:bg-primary/10 cursor-pointer">
							<Settings className="mr-2 h-4 w-4" />
							<span>Preferences</span>
						</DropdownMenuItem>
						<DropdownMenuSeparator className="bg-primary/10" />
						<DropdownMenuItem
							onClick={() => mutate()}
							className="hover:bg-destructive/10 text-destructive cursor-pointer"
						>
							<LogOut className="mr-2 h-4 w-4" />
							<span>Log out</span>
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	)
}
