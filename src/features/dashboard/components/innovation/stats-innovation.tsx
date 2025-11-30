'use client'

import { KpiGrid } from '@/components/shared/kpi-grid'
import { Skeleton } from '@/components/ui/skeleton'
import { useInnovationKPIsQuery } from '../../queries/use-innovation-kpis'

export function StatsInnovation() {
	const { data, isLoading, isError } = useInnovationKPIsQuery()

	if (isLoading) {
		return <Skeleton className="h-24 w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading stats.</div>
		)
	}

	return <KpiGrid stats={data} />
}
