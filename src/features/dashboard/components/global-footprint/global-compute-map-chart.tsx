'use client'

import { Treemap } from '@/components/shared/charts/treemap'
import { Skeleton } from '@/components/ui/skeleton'
import { useGlobalComputeMapQuery } from '../../queries/use-global-compute-map-data'

export function GlobalComputeMapChart() {
	const { data, isLoading, isError } = useGlobalComputeMapQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	return (
		<Treemap
			data={data.treemapData}
			dataKeys={[{ key: 'size', name: 'Compute Power' }]}
			className="h-[300px]"
		/>
	)
}
