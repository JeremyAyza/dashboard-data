'use client'

import { CardChartDashboard } from '../components/card-chart-dashboard'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
	User,
	Mail,
	Shield,
	Clock,
	Settings,
	Bell,
	Palette,
	Save
} from 'lucide-react'
import { Switch } from '@/components/ui/switch'

export function ProfilePage() {
	return (
		<div className="space-y-6">
			{/* Header */}
			<div>
				<h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
				<p className="text-muted-foreground mt-1">
					Manage your account preferences and system settings
				</p>
			</div>

			{/* Profile Overview */}
			<div className="grid gap-6 lg:grid-cols-3">
				{/* User Card */}
				<CardChartDashboard variant="glow" classCard="lg:col-span-1">
					<div className="flex flex-col items-center text-center space-y-4">
						<Avatar className="h-24 w-24 border-4 border-primary/30">
							<AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground text-2xl font-bold">
								IO
							</AvatarFallback>
						</Avatar>
						<div>
							<h3 className="text-xl font-semibold">Admin User</h3>
							<p className="text-sm text-muted-foreground">admin@insightos.ai</p>
						</div>
						<Badge className="bg-primary/20 text-primary border-primary/30">
							System Administrator
						</Badge>
						<div className="w-full pt-4 border-t border-border/50 space-y-2">
							<div className="flex items-center justify-between text-sm">
								<span className="text-muted-foreground">Member since</span>
								<span className="font-medium">Jan 2024</span>
							</div>
							<div className="flex items-center justify-between text-sm">
								<span className="text-muted-foreground">Last login</span>
								<span className="font-medium">2 hours ago</span>
							</div>
						</div>
					</div>
				</CardChartDashboard>

				{/* Activity Stats */}
				<CardChartDashboard classCard="lg:col-span-2">
					<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
						<div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
							<div className="flex items-center gap-2 text-primary mb-2">
								<User className="h-4 w-4" />
								<span className="text-xs font-medium">Sessions</span>
							</div>
							<p className="text-2xl font-bold">247</p>
						</div>
						<div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
							<div className="flex items-center gap-2 text-secondary mb-2">
								<Clock className="h-4 w-4" />
								<span className="text-xs font-medium">Uptime</span>
							</div>
							<p className="text-2xl font-bold">99.8%</p>
						</div>
						<div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
							<div className="flex items-center gap-2 text-accent mb-2">
								<Shield className="h-4 w-4" />
								<span className="text-xs font-medium">Security</span>
							</div>
							<p className="text-2xl font-bold">A+</p>
						</div>
						<div className="p-4 rounded-lg bg-muted border border-border">
							<div className="flex items-center gap-2 text-foreground/70 mb-2">
								<Settings className="h-4 w-4" />
								<span className="text-xs font-medium">Actions</span>
							</div>
							<p className="text-2xl font-bold">1.2K</p>
						</div>
					</div>
				</CardChartDashboard>
			</div>

			{/* Settings Sections */}
			<div className="grid gap-6 lg:grid-cols-2">
				{/* Account Information */}
				<CardChartDashboard
					title="Account Information"
					description="Update your personal details"
				>
					<div className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor="name">Full Name</Label>
							<div className="relative">
								<User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
								<Input
									id="name"
									defaultValue="Admin User"
									className="pl-10 bg-card/50 border-primary/20"
								/>
							</div>
						</div>
						<div className="space-y-2">
							<Label htmlFor="email">Email Address</Label>
							<div className="relative">
								<Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
								<Input
									id="email"
									type="email"
									defaultValue="admin@insightos.ai"
									className="pl-10 bg-card/50 border-primary/20"
								/>
							</div>
						</div>
						<div className="space-y-2">
							<Label htmlFor="role">Role</Label>
							<div className="relative">
								<Shield className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
								<Input
									id="role"
									defaultValue="System Administrator"
									disabled
									className="pl-10 bg-muted/50"
								/>
							</div>
						</div>
					</div>
				</CardChartDashboard>

				{/* Preferences */}
				<CardChartDashboard
					title="Preferences"
					description="Customize your experience"
					variant="gradient"
				>
					<div className="space-y-6">
						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<div className="flex items-center gap-2">
									<Bell className="h-4 w-4 text-primary" />
									<Label>Email Notifications</Label>
								</div>
								<p className="text-sm text-muted-foreground">
									Receive alerts about system events
								</p>
							</div>
							<Switch defaultChecked />
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<div className="flex items-center gap-2">
									<Shield className="h-4 w-4 text-primary" />
									<Label>Two-Factor Authentication</Label>
								</div>
								<p className="text-sm text-muted-foreground">
									Enhanced security for your account
								</p>
							</div>
							<Switch defaultChecked />
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<div className="flex items-center gap-2">
									<Palette className="h-4 w-4 text-primary" />
									<Label>Dark Mode</Label>
								</div>
								<p className="text-sm text-muted-foreground">
									Use dark color scheme
								</p>
							</div>
							<Switch defaultChecked />
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<div className="flex items-center gap-2">
									<Clock className="h-4 w-4 text-primary" />
									<Label>Auto Logout</Label>
								</div>
								<p className="text-sm text-muted-foreground">
									After 30 minutes of inactivity
								</p>
							</div>
							<Switch />
						</div>
					</div>
				</CardChartDashboard>
			</div>

			{/* Save Button */}
			<div className="flex justify-end">
				<Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90">
					<Save className="mr-2 h-4 w-4" />
					Save Changes
				</Button>
			</div>
		</div>
	)
}
