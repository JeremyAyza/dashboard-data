import { cn } from '@/app/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import type { LucideIcon } from 'lucide-react'
import { TrendIndicator } from './trend-indicator'

interface StatCardProps {
	label: string
	value: string | number
	change?: {
		value: string
		type: 'positive' | 'negative' | 'neutral'
	}
	icon?: LucideIcon
	iconColor?: string
	className?: string
	size?: 'sm' | 'md' | 'lg'
}

export function StatCard({
	label,
	value,
	change,
	icon: Icon,
	iconColor = 'text-primary',
	className,
	size = 'sm'
}: StatCardProps) {
	const sizeClasses = {
		sm: 'py-2',
		md: 'p-4',
		lg: 'p-6'
	}

	const valueSizeClasses = {
		sm: 'text-xl',
		md: 'text-2xl',
		lg: 'text-3xl'
	}

	return (
		<Card className={cn('py-3', className)}>
			<CardContent className={cn('flex flex-col', sizeClasses[size])}>
				<div className="flex justify-between ">
					<p className="text-sm font-medium text-muted-foreground">{label}</p>
					{Icon && (
						<div
							className={cn(
								'h-10 w-10 rounded-full bg-muted flex items-center justify-center',
								iconColor
							)}
						>
							<Icon className="h-5 w-5" />
						</div>
					)}
				</div>
				<div className="flex gap-2 flex-col ">
					<p
						className={cn('font-bold text-foreground', valueSizeClasses[size])}
					>
						{value}
					</p>
					{change && <TrendIndicator value={change.value} type={change.type} />}
				</div>
				{/* {Icon && (
					<div
						className={cn(
							'h-10 w-10 rounded-lg bg-muted flex items-center justify-center',
							iconColor
						)}
					>
						<Icon className="h-5 w-5" />
					</div>
				)} */}
			</CardContent>
		</Card>
	)
}
