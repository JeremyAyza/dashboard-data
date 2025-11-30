'use client'

import { KpiGrid } from '@/components/shared/kpi-grid'
import { Skeleton } from '@/components/ui/skeleton'
import { useEthicalKPIsQuery } from '../../queries/use-ethical-kpis'

export function StatsEthicalMetrics() {
	const { data, isLoading, isError } = useEthicalKPIsQuery()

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
