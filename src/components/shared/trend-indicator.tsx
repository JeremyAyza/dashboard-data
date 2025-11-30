import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/app/lib/utils'

interface TrendIndicatorProps {
	value: string
	type: 'positive' | 'negative' | 'neutral'
	className?: string
	showIcon?: boolean
}

export function TrendIndicator({
	value,
	type,
	className,
	showIcon = true
}: TrendIndicatorProps) {
	const Icon =
		type === 'positive'
			? TrendingUp
			: type === 'negative'
				? TrendingDown
				: Minus

	return (
		<div
			className={cn(
				'flex items-center space-x-1 text-xs font-medium',
				type === 'positive' && 'text-green-500',
				type === 'negative' && 'text-red-500',
				type === 'neutral' && 'text-muted-foreground',
				className
			)}
		>
			{showIcon && <Icon className="h-3 w-3" />}
			<span>{value}</span>
		</div>
	)
}
