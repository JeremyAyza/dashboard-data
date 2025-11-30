'use client'

import type React from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Lock, Mail, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useLoginMutation } from '../hooks/use-login-mutation'

export function LoginForm() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const loginMutation = useLoginMutation()

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		loginMutation.mutate({ email, password })
	}

	return (
		<div className="space-y-8">
			{/* Header */}
			<div className="space-y-3">
				<h1 className="text-4xl font-bold tracking-tight">
					Welcome back
				</h1>
				<p className="text-muted-foreground text-lg">
					Access the AI Monitoring Platform
				</p>
			</div>

			{/* Form */}
			<form onSubmit={handleSubmit} className="space-y-6">
				<div className="space-y-4">
					{/* Email Field */}
					<div className="space-y-2">
						<Label htmlFor="email" className="text-sm font-medium text-foreground/80">
							Email Address
						</Label>
						<div className="relative group">
							<Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
							<Input
								id="email"
								type="email"
								placeholder="admin@insightos.ai"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="pl-12 h-12 bg-card/50 border-primary/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
								required
							/>
						</div>
					</div>

					{/* Password Field */}
					<div className="space-y-2">
						<Label htmlFor="password" className="text-sm font-medium text-foreground/80">
							Password
						</Label>
						<div className="relative group">
							<Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
							<Input
								id="password"
								type="password"
								placeholder="Enter your password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="pl-12 h-12 bg-card/50 border-primary/20 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
								required
							/>
						</div>
					</div>
				</div>

				{/* Forgot Password */}
				<div className="flex items-center justify-between">
					<div className="flex items-center space-x-2">
						<input
							type="checkbox"
							id="remember"
							className="w-4 h-4 rounded border-primary/20 text-primary focus:ring-primary/20"
						/>
						<label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
							Remember me
						</label>
					</div>
					<button
						type="button"
						className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
					>
						Forgot password?
					</button>
				</div>

				{/* Submit Button */}
				<Button
					type="submit"
					loading={loginMutation.isPending}
					className="w-full h-12 bg-gradient-to-r from-primary via-primary to-secondary hover:from-primary/90 hover:via-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/30 transition-all group"
				>
					{!loginMutation.isPending && (
						<>
							Sign In
							<ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
						</>
					)}
				</Button>
			</form>

			{/* Demo Credentials */}
			<div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
				<p className="text-xs text-muted-foreground mb-2 font-medium">Demo Credentials:</p>
				<div className="space-y-1 text-xs">
					<p className="text-foreground/70">
						<span className="text-muted-foreground">Email:</span> admin@insightos.ai
					</p>
					<p className="text-foreground/70">
						<span className="text-muted-foreground">Password:</span> password123
					</p>
				</div>
			</div>
		</div>
	)
}
