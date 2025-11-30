'use client'

import { DateRangePicker } from '@/components/shared/filters/date-range-picker'
import { FilterBadge } from '@/components/shared/filters/filter-badge'
import { FilterSelect } from '@/components/shared/filters/filter-select'
import { Button } from '@/components/ui/button'
import { useFilters } from '../hooks/use-filters'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/app/lib/utils'

const filterOptions = {
	modelType: [
		{ value: 'llm', label: 'Large Language Models', count: 127 },
		{ value: 'vision', label: 'Computer Vision', count: 89 },
		{ value: 'audio', label: 'Audio Processing', count: 56 },
		{ value: 'multimodal', label: 'Multimodal', count: 34 }
	],
	region: [
		{ value: 'north-america', label: 'North America', count: 45 },
		{ value: 'europe', label: 'Europe', count: 38 },
		{ value: 'asia-pacific', label: 'Asia Pacific', count: 42 },
		{ value: 'latam', label: 'Latin America', count: 29 }
	],
	provider: [
		{ value: 'openai', label: 'OpenAI', count: 67 },
		{ value: 'anthropic', label: 'Anthropic', count: 54 },
		{ value: 'google', label: 'Google', count: 43 },
		{ value: 'meta', label: 'Meta', count: 31 }
	],
	status: [
		{ value: 'active', label: 'Active', count: 89 },
		{ value: 'training', label: 'Training', count: 45 },
		{ value: 'maintenance', label: 'Maintenance', count: 23 },
		{ value: 'deprecated', label: 'Deprecated', count: 12 }
	],
	ethicsScore: [
		{ value: 'high', label: 'High (90+)', count: 78 },
		{ value: 'medium', label: 'Medium (70-89)', count: 65 },
		{ value: 'low', label: 'Low (<70)', count: 23 }
	],
	capability: [
		{ value: 'reasoning', label: 'Reasoning', count: 78 },
		{ value: 'image-gen', label: 'Image Generation', count: 65 },
		{ value: 'code', label: 'Code Generation', count: 43 },
		{ value: 'translation', label: 'Translation', count: 29 }
	]
}

export function FilterBar() {
	const {
		filters,
		updateFilter,
		clearFilter,
		clearAllFilters,
		getActiveFilters,
		hasActiveFilters
	} = useFilters()

	const [isExpanded, setIsExpanded] = useState(false)
	const activeFilters = getActiveFilters()
	const activeCount = activeFilters.length

	return (
		<div className="space-y-4">
			{/* Filter Header */}
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
						<SlidersHorizontal className="h-4 w-4 text-primary" />
						<span className="text-sm font-medium">Filters</span>
						{activeCount > 0 && (
							<span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
								{activeCount}
							</span>
						)}
					</div>

					{hasActiveFilters() && (
						<Button
							variant="ghost"
							size="sm"
							onClick={clearAllFilters}
							className="h-8 text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10"
						>
							<X className="h-3 w-3 mr-1" />
							Clear all
						</Button>
					)}
				</div>

				<Button
					variant="ghost"
					size="sm"
					onClick={() => setIsExpanded(!isExpanded)}
					className="h-8 gap-2 hover:bg-primary/10"
				>
					{isExpanded ? 'Collapse' : 'Expand'}
					<ChevronDown className={cn(
						"h-3 w-3 transition-transform",
						isExpanded && "rotate-180"
					)} />
				</Button>
			</div>

			{/* Filter Grid */}
			<div className={cn(
				"grid gap-3 transition-all duration-300 overflow-hidden",
				isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
			)}>
				<div className="overflow-hidden">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 p-4 rounded-lg bg-gradient-to-br from-card/50 to-card/30 border border-primary/10 backdrop-blur-sm">
						<FilterSelect
							placeholder="Model Type"
							options={filterOptions.modelType}
							value={filters.modelType}
							onValueChange={(value) => updateFilter('modelType', value)}
							onClear={() => clearFilter('modelType')}
							showCount={true}
						/>

						<FilterSelect
							placeholder="Region"
							options={filterOptions.region}
							value={filters.region}
							onValueChange={(value) => updateFilter('region', value)}
							onClear={() => clearFilter('region')}
							showCount={true}
						/>

						<FilterSelect
							placeholder="Provider"
							options={filterOptions.provider}
							value={filters.provider}
							onValueChange={(value) => updateFilter('provider', value)}
							onClear={() => clearFilter('provider')}
							showCount={true}
						/>

						<FilterSelect
							placeholder="Status"
							options={filterOptions.status}
							value={filters.status}
							onValueChange={(value) => updateFilter('status', value)}
							onClear={() => clearFilter('status')}
							showCount={true}
						/>

						<FilterSelect
							placeholder="Ethics Score"
							options={filterOptions.ethicsScore}
							value={filters.ethicsScore}
							onValueChange={(value) => updateFilter('ethicsScore', value)}
							onClear={() => clearFilter('ethicsScore')}
							showCount={true}
						/>

						<FilterSelect
							placeholder="Capability"
							options={filterOptions.capability}
							value={filters.capability}
							onValueChange={(value) => updateFilter('capability', value)}
							onClear={() => clearFilter('capability')}
							showCount={true}
						/>
					</div>

					{/* Date Range - Separate Row */}
					<div className="mt-3 px-4 py-3 rounded-lg bg-gradient-to-br from-secondary/5 to-transparent border border-secondary/10">
						<DateRangePicker
							value={filters.dateRange}
							onChange={(range) => updateFilter('dateRange', range)}
						/>
					</div>
				</div>
			</div>

			{/* Active Filters Badges */}
			{activeFilters.length > 0 && (
				<div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
					<span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
						Active:
					</span>
					{activeFilters.map((filter) => (
						<FilterBadge
							key={filter.key}
							label={filter.label}
							value={filter.value}
							onRemove={() => clearFilter(filter.key)}
						/>
					))}
				</div>
			)}
		</div>
	)
}
