'use client'

import { LineChart } from '@/components/shared/charts/line-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useCarbonEmissionsQuery } from '../../queries/use-carbon-emissions-data'

export function CarbonEmissionsChart() {
	const { data, isLoading, isError } = useCarbonEmissionsQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	return (
		<LineChart
			data={data.data}
			dataKeys={data.dataKeys}
			xAxisKey="x"
			className="h-[300px]"
		/>
	)
}
