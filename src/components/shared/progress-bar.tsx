import { cn } from '@/app/lib/utils'

interface ProgressBarProps {
	value: number
	max?: number
	className?: string
	showPercentage?: boolean
	color?: 'primary' | 'success' | 'warning' | 'danger'
}

export function ProgressBar({
	value,
	max = 100,
	className,
	showPercentage = false,
	color = 'primary'
}: ProgressBarProps) {
	const percentage = Math.min((value / max) * 100, 100)

	const colorClasses = {
		primary: 'bg-primary',
		success: 'bg-green-500',
		warning: 'bg-yellow-500',
		danger: 'bg-red-500'
	}

	return (
		<div className={cn('space-y-1', className)}>
			<div className="w-full bg-muted rounded-full h-2">
				<div
					className={cn(
						'h-2 rounded-full transition-all duration-300',
						colorClasses[color]
					)}
					style={{ width: `${percentage}%` }}
				/>
			</div>
			{showPercentage && (
				<div className="text-xs text-muted-foreground text-right">
					{percentage.toFixed(1)}%
				</div>
			)}
		</div>
	)
}
