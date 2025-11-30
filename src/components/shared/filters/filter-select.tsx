'use client'

import { Badge } from '@/components/ui/badge'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'

interface FilterOption {
	value: string
	label: string
	count?: number
}

interface FilterSelectProps {
	placeholder: string
	options: FilterOption[]
	value?: string
	onValueChange: (value: string) => void
	onClear?: () => void
	showCount?: boolean
	className?: string
}

export function FilterSelect({
	placeholder,
	options,
	value,
	onValueChange,
	onClear,
	showCount = false,
	className
}: FilterSelectProps) {
	// const selectedOption = options.find((option) => option.value === value)
	const handleChange = (newVal: string) => {
		console.log(newVal, value)
		if (newVal === value) {
			onClear?.()
			return
		}

		onValueChange(newVal)
	}

	return (
		<div className="relative">
			<Select value={value} onValueChange={handleChange}>
				<SelectTrigger className={className}>
					<SelectValue placeholder={placeholder} />
				</SelectTrigger>
				<SelectContent>
					{options.map((option) => (
						<SelectItem key={option.value} value={option.value}>
							<div className="flex items-center justify-between w-full">
								<span className="">{option.label}</span>
								{showCount && option.count && (
									<Badge className="ml-2 text-xs">{option.count} </Badge>
								)}
							</div>
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			{/* {value && onClear && (
				<button
					onClick={onClear}
					className="absolute right-8 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
				>
					<X className="h-3 w-3" />
				</button>
			)} */}
		</div>
	)
}
