'use client'

import { LoginForm } from '../components/login-form'
import { Activity, Shield, Zap } from 'lucide-react'

export function LoginPage() {
	return (
		<div className="min-h-screen flex bg-background">
			{/* Left Panel - Login Form */}
			<div className="flex-1 relative flex flex-col justify-center px-8 py-12 lg:px-16">
				{/* Logo/Brand */}
				<div className="absolute top-8 left-8 flex items-center gap-3">
					<div className="relative">
						<div className="size-10 bg-gradient-to-br from-primary via-primary to-secondary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg shadow-primary/50">
							IO
						</div>
						<div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background animate-pulse" />
					</div>
					<div className="flex flex-col">
						<span className="font-bold text-xl bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
							InsightOS
						</span>
						<span className="text-[10px] text-muted-foreground uppercase tracking-wider">
							AI Monitoring Platform
						</span>
					</div>
				</div>

				{/* Login Form Container */}
				<div className="mx-auto w-full max-w-md">
					<LoginForm />
				</div>

				{/* Footer */}
				<div className="absolute bottom-8 left-8 right-8 lg:right-auto">
					<p className="text-xs text-muted-foreground">
						© 2025 InsightOS. All rights reserved.
					</p>
				</div>
			</div>

			{/* Right Panel - Feature Showcase */}
			<div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary/10 via-secondary/10 to-background relative overflow-hidden p-12">
				{/* Background pattern */}
				<div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
				<div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

				{/* Content */}
				<div className="relative z-10 flex flex-col justify-center space-y-12">
					<div>
						<h2 className="text-4xl font-bold text-foreground mb-4">
							Welcome to the Future of
							<span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
								AI Monitoring
							</span>
						</h2>
						<p className="text-lg text-muted-foreground max-w-lg">
							Monitor global AI infrastructure, track ethical compliance, and visualize real-time metrics across 15 data centers worldwide.
						</p>
					</div>

					{/* Feature Cards */}
					<div className="grid gap-6 max-w-lg">
						<div className="flex gap-4 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20 hover:border-primary/40 transition-all">
							<div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
								<Activity className="w-6 h-6 text-primary" />
							</div>
							<div>
								<h3 className="font-semibold text-foreground mb-1">Real-time Monitoring</h3>
								<p className="text-sm text-muted-foreground">
									Track API requests, compute units, and training jobs across global infrastructure.
								</p>
							</div>
						</div>

						<div className="flex gap-4 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-secondary/20 hover:border-secondary/40 transition-all">
							<div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center">
								<Shield className="w-6 h-6 text-secondary" />
							</div>
							<div>
								<h3 className="font-semibold text-foreground mb-1">Ethics & Compliance</h3>
								<p className="text-sm text-muted-foreground">
									Monitor safety scores, bias detection, and fairness metrics in real-time.
								</p>
							</div>
						</div>

						<div className="flex gap-4 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-accent/20 hover:border-accent/40 transition-all">
							<div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center">
								<Zap className="w-6 h-6 text-accent" />
							</div>
							<div>
								<h3 className="font-semibold text-foreground mb-1">Innovation Pipeline</h3>
								<p className="text-sm text-muted-foreground">
									Track active models, research trends, and development analytics.
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Decorative elements */}
				<div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
				<div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
			</div>
		</div>
	)
}
