import { DevDataOpener } from '@/components/shared/dev-data-opener'
import { Card } from '@/components/ui/card'
import { cn } from '@/app/lib/utils'

export const CardChartDashboard = ({
	children,
	description,
	classContent,
	classCard,
	data,
	title,
	variant = 'default'
}: {
	children: React.ReactNode
	description?: string
	title?: string
	classContent?: string
	classCard?: string
	data?: any
	variant?: 'default' | 'gradient' | 'glow' | 'minimal'
}) => {
	const variantStyles = {
		default: 'border-primary/20 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm',
		gradient: 'border-primary/30 bg-gradient-to-br from-primary/5 via-card to-secondary/5 backdrop-blur-md',
		glow: 'border-primary/40 bg-card/90 backdrop-blur-md shadow-[0_0_20px_-5px] shadow-primary/20',
		minimal: 'border-border/50 bg-card/60 backdrop-blur-sm'
	}

	return (
		<Card className={cn(
			'relative overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10',
			variantStyles[variant],
			classCard
		)}>
			{/* Accent Line */}
			<div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

			{/* Corner Accent */}
			<div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent pointer-events-none" />

			{/* Dev Data Opener */}
			<div className="relative w-full">
				{
					data &&
					<DevDataOpener data={data} className="absolute right-4 top-4 z-10 rounded-full" />
				}
			</div>

			{/* Header */}
			{(title || description) && (
				<div className="px-6 pt-6 pb-4 space-y-1.5">
					{title && (
						<h3 className="text-lg font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
							<span className="w-1 h-4 bg-primary rounded-full" />
							{title}
						</h3>
					)}
					{description && (
						<p className="text-sm text-muted-foreground/80 pl-3">
							{description}
						</p>
					)}
				</div>
			)}

			{/* Content */}
			<div className={cn('px-6 pb-6', classContent)}>
				{children}
			</div>

			{/* Bottom Glow */}
			<div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
		</Card>
	)
}
