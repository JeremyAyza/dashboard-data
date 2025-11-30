'use client'

import { DataTable } from '@/components/shared/data-table'
import { Skeleton } from '@/components/ui/skeleton'
import { useActiveModelsQuery } from '../../queries/use-active-models-data'
import { ColumnDef } from '@tanstack/react-table'
import { CompetitiveMatrixItem } from '../../types/competitive-matrix'

export function ActiveModelsTable() {
	const { data, isLoading, isError } = useActiveModelsQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	// rank -> Rank, brand -> Model, stores -> Active Nodes, skus -> Versions, penetration -> Reliability, avgPrice -> Latency, strength -> Strength, trend -> Trend
	const columns: ColumnDef<CompetitiveMatrixItem>[] = [
		{ accessorKey: "rank", header: "Rank" },
		{ accessorKey: "brand", header: "Model Name" },
		{ accessorKey: "stores", header: "Active Nodes" },
		{ accessorKey: "skus", header: "Versions" },
		{ accessorKey: "penetration", header: "Reliability %" },
		{ accessorKey: "avgPrice", header: "Latency" },
		{ accessorKey: "strength", header: "Primary Strength" },
		{ accessorKey: "trend", header: "Growth" },
	]

	return <DataTable columns={columns} data={data} />
}
