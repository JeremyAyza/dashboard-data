'use client'

import { BarChart } from '@/components/shared/charts/bar-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useModelUsageQuery } from '../../queries/use-model-usage-data'

export function ModelUsageChart() {
	const { data, isLoading, isError } = useModelUsageQuery()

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
