'use client'

import { cn } from '@/app/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
	Popover,
	PopoverContent,
	PopoverTrigger
} from '@/components/ui/popover'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { CalendarIcon } from 'lucide-react'
import { useState } from 'react'
import type { DateRange } from 'react-day-picker'

interface DateRangePickerProps {
	value?: DateRange
	onChange: (range: DateRange | undefined) => void
	className?: string
}

const presetRanges = [
	{ label: 'Últimos 7 días', value: '7d' },
	{ label: 'Últimos 30 días', value: '30d' },
	{ label: 'Últimos 3 meses', value: '3m' },
	{ label: 'Últimos 6 meses', value: '6m' },
	{ label: 'Último año', value: '1y' },
	{ label: 'Personalizado', value: 'custom' }
]

export function DateRangePicker({
	value,
	onChange,
	className
}: DateRangePickerProps) {
	const [selectedPreset, setSelectedPreset] = useState('6m')
	const [isOpen, setIsOpen] = useState(false)

	const handlePresetChange = (preset: string) => {
		setSelectedPreset(preset)

		if (preset === 'custom') {
			setIsOpen(true)
			return
		}

		const now = new Date()
		const from = new Date()

		switch (preset) {
			case '7d':
				from.setDate(now.getDate() - 7)
				break
			case '30d':
				from.setDate(now.getDate() - 30)
				break
			case '3m':
				from.setMonth(now.getMonth() - 3)
				break
			case '6m':
				from.setMonth(now.getMonth() - 6)
				break
			case '1y':
				from.setFullYear(now.getFullYear() - 1)
				break
		}

		onChange({ from, to: now })
	}

	const formatDateRange = () => {
		if (!value?.from) return 'Seleccionar período'

		if (value.from && value.to) {
			return `${format(value.from, 'dd MMM', { locale: es })} - ${format(
				value.to,
				'dd MMM yyyy',
				{ locale: es }
			)}`
		}

		return format(value.from, 'dd MMM yyyy', { locale: es })
	}

	return (
		<div className="flex items-center space-x-2">
			<Select value={selectedPreset} onValueChange={handlePresetChange}>
				<SelectTrigger className="w-[170px]">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{presetRanges.map((range) => (
						<SelectItem key={range.value} value={range.value}>
							{range.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			{selectedPreset === 'custom' && (
				<Popover open={isOpen} onOpenChange={setIsOpen}>
					<PopoverTrigger asChild>
						<Button
							variant="outline"
							className={cn(
								'w-[240px] justify-start text-left font-normal',
								!value && 'text-muted-foreground',
								className
							)}
						>
							<CalendarIcon className="mr-2 h-4 w-4" />
							{formatDateRange()}
						</Button>
					</PopoverTrigger>
					<PopoverContent className="w-auto p-0" align="start">
						<Calendar
							initialFocus
							mode="range"
							defaultMonth={value?.from}
							selected={value}
							onSelect={onChange}
							numberOfMonths={2}
							locale={es}
						/>
					</PopoverContent>
				</Popover>
			)}
		</div>
	)
}
