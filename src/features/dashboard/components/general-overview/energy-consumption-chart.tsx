'use client'

import { BubbleChart } from '@/components/shared/charts/bubble-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useEnergyConsumptionQuery } from '../../queries/use-energy-consumption-data'

export function EnergyConsumptionChart() {
	const { data, isLoading, isError } = useEnergyConsumptionQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	return (
		<BubbleChart
			data={data.data}
			dataKeys={data.dataKeys}
			className="h-[300px]"
		/>
	)
}
