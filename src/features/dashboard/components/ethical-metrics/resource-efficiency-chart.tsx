'use client'

import { DonutChart } from '@/components/shared/charts/donut-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useResourceEfficiencyQuery } from '../../queries/use-resource-efficiency-data'

export function ResourceEfficiencyChart() {
	const { data, isLoading, isError } = useResourceEfficiencyQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	return (
		<div className="grid grid-cols-2 gap-4">
			<div className="space-y-2 text-center">
				<h4 className="text-sm font-medium text-muted-foreground">Real Usage</h4>
				<DonutChart
					data={data.real.data}
					category="value"
					index="name"
					className="h-[250px]"
				/>
			</div>
			<div className="space-y-2 text-center">
				<h4 className="text-sm font-medium text-muted-foreground">Target</h4>
				<DonutChart
					data={data.objective.data}
					category="value"
					index="name"
					className="h-[250px]"
				/>
			</div>
		</div>
	)
}
