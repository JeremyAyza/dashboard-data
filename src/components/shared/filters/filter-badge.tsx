'use client'

import { cn } from '@/app/lib/utils'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

interface FilterBadgeProps {
	label: string
	value: string
	onRemove: () => void
	className?: string
}

export function FilterBadge({
	label,
	value,
	onRemove,
	className
}: FilterBadgeProps) {
	return (
		<Badge
			variant="secondary"
			className={cn('flex items-center space-x-1 pr-1', className)}
		>
			<span className="text-xs">
				<span className="font-medium">{label}:</span> {value}
			</span>
			<button
				onClick={onRemove}
				className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
			>
				<X className="h-3 w-3" />
			</button>
		</Badge>
	)
}
