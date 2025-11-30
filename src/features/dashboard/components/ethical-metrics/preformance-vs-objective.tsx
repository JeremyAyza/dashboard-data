'use client'

import { DonutChart } from '@/components/shared/charts/donut-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { usePerformanceVsObjectiveQuery } from '../../queries/use-performance-vs-objective-data'

export function PerformanceVsObjective() {
	const { data, isLoading, isError } = usePerformanceVsObjectiveQuery()

	if (isLoading) {
		return (
			<div className="grid grid-cols-2 gap-4 content-start min-h-[300px]">
				<Skeleton className="h-[250px] w-full rounded-md" />
				<Skeleton className="h-[250px] w-full rounded-md" />
			</div>
		)
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error al cargar los datos.</div>
		)
	}

	return (
		<div className="grid grid-cols-2 gap-4 content-start min-h-[300px]">
			<div className="text-sm font-medium text-center">Real</div>
			<div className="text-sm font-medium text-center">Objetivo</div>

			<DonutChart data={data.real.data} showLegend />
			<DonutChart data={data.objective.data} showLegend />
		</div>
	)
}
