import { cn } from '@/app/lib/utils'
import type React from 'react'

interface KpiGridProps {
	children: React.ReactNode
	columns?: 2 | 3 | 4 | 5
	className?: string
}

export function KpiGrid({ children, columns = 4, className }: KpiGridProps) {
	const gridClasses = {
		2: 'grid-cols-1 md:grid-cols-2',
		3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
		4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
		5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
	}

	return (
		<div className={cn('grid gap-4', gridClasses[columns], className)}>
			{children}
		</div>
	)
}
