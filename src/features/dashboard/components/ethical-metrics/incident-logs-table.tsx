'use client'

import { DataTable } from '@/components/shared/data-table'
import { Skeleton } from '@/components/ui/skeleton'
import { useIncidentLogsQuery } from '../../queries/use-incident-logs-data'
import { ColumnDef } from '@tanstack/react-table'
import { AnalysisSkuSummaryItem } from '../../types/analysis-sku-summary'

export function IncidentLogsTable() {
	const { data, isLoading, isError } = useIncidentLogsQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading logs.</div>
		)
	}

	// Need to define columns here or import them. For simplicity, I'll define them here based on the data structure.
	// rank -> ID, product -> Event, volume -> Severity, participation -> Impact, penetration -> Status, trend -> Trend, districts -> Region
	const columns: ColumnDef<AnalysisSkuSummaryItem>[] = [
		{ accessorKey: "rank", header: "ID" },
		{ accessorKey: "product", header: "Event" },
		{ accessorKey: "volume", header: "Severity" },
		{ accessorKey: "participation", header: "Impact Score" },
		{ accessorKey: "penetration", header: "Resolved %" },
		{ accessorKey: "trend", header: "Freq Trend" },
		{ accessorKey: "districts", header: "Region" },
	]

	return <DataTable columns={columns} data={data} />
}
