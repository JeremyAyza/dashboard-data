'use client'

import { BarChart } from '@/components/shared/charts/bar-chart'

import { Skeleton } from '@/components/ui/skeleton'
import { useAIActivityQuery } from '../../queries/use-ai-activity-data'

export function AIActivityChart() {
	const { data, isLoading, isError } = useAIActivityQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	return (
		<BarChart
			data={data.data}
			dataKeys={data.dataKeys}
			xAxisKey="month"
			className="h-[300px]"
		/>
	)
}
