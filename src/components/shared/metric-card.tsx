import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/app/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface MetricCardProps {
	title: string
	value: string | number
	change?: string
	changeType?: 'positive' | 'negative' | 'neutral'
	icon?: LucideIcon
	iconColor?: string
	subtitle?: string
	className?: string
}

export function MetricCard({
	title,
	value,
	change,
	changeType = 'neutral',
	icon: Icon,
	iconColor = 'text-primary',
	subtitle,
	className
}: MetricCardProps) {
	return (
		<Card className={cn('', className)}>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium text-muted-foreground">
					{title}
				</CardTitle>
				{Icon && (
					<div
						className={cn(
							'h-8 w-8 rounded-lg bg-muted flex items-center justify-center',
							iconColor
						)}
					>
						<Icon className="h-4 w-4" />
					</div>
				)}
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold text-foreground">{value}</div>
				{(change || subtitle) && (
					<div className="flex items-center space-x-2 text-xs">
						{change && (
							<span
								className={cn(
									'font-medium',
									changeType === 'positive' && 'text-green-500',
									changeType === 'negative' && 'text-red-500',
									changeType === 'neutral' && 'text-muted-foreground'
								)}
							>
								{change}
							</span>
						)}
						{subtitle && (
							<span className="text-muted-foreground">{subtitle}</span>
						)}
					</div>
				)}
			</CardContent>
		</Card>
	)
}
