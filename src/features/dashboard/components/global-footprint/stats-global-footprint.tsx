'use client'

import { KpiGrid } from '@/components/shared/kpi-grid'
import { Skeleton } from '@/components/ui/skeleton'
import { useGlobalFootprintKPIsQuery } from '../../queries/use-global-footprint-kpis'

export function StatsGlobalFootprint() {
	const { data, isLoading, isError } = useGlobalFootprintKPIsQuery()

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
