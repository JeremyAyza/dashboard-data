'use client'

import { BarChart } from '@/components/shared/charts/bar-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useParticipationBySkuQuery } from '../../queries/use-participation-by-sku'

export function ParticipationBySku() {
	const { data, isLoading, isError } = useParticipationBySkuQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error al cargar los datos.</div>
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
