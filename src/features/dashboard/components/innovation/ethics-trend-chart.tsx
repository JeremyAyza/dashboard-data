'use client'

import { LineChart } from '@/components/shared/charts/line-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useEthicsTrendQuery } from '../../queries/use-ethics-trend-data'

export function EthicsTrendChart() {
	const { data, isLoading, isError } = useEthicsTrendQuery()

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
			xAxisKey="month"
			className="h-[300px]"
		/>
	)
}
