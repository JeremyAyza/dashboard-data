'use client'

import { RadarChart } from '@/components/shared/charts/radar-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useEthicalRadarQuery } from '../../queries/use-ethical-radar-data'

export function EthicalRadarChart() {
	const { data, isLoading, isError } = useEthicalRadarQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	return (
		<RadarChart
			data={data.data}
			dataKeys={data.dataKeys}
			indexKey="subject"
			className="h-[300px]"
		/>
	)
}
