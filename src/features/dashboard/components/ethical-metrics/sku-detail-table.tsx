'use client'

import { DataTable } from '@/components/shared/data-table'
import { Badge } from '@/components/ui/badge'

import type { ColumnDef } from '@tanstack/react-table'
import { useSkuDetailsQuery } from '../../queries/use-analysis-sku-summary'
import { Progress } from '@/components/ui/progress'
import type { AnalysisSkuSummaryItem } from '../../types/analysis-sku-summary'

export const skuColumns: ColumnDef<AnalysisSkuSummaryItem>[] = [
	{
		accessorKey: 'product',
		header: 'Producto (SKU)',
		cell: ({ row }) => (
			<div className="flex items-center space-x-3">
				<div className="flex h-6 w-6 items-center justify-center rounded bg-muted text-xs font-medium">
					#{row.original.rank}
				</div>
				<span className="text-sm font-medium">{row.original.product}</span>
			</div>
		)
	},
	{
		accessorKey: 'volume',
		header: 'Volumen',
		cell: ({ row }) => (
			<span className="text-sm text-muted-foreground">
				{row.original.volume}
			</span>
		)
	},
	{
		accessorKey: 'participation',
		accessorFn: (row) => `${row.participation}%`,
		header: 'Participación'
	},
	{
		accessorKey: 'penetration',
		header: 'Penetración',
		cell: ({ row }) => {
			const value = row.original.penetration
			return (
				<div className=" flex gap-4 items-center ">
					<Progress value={value} />
					<span className="text-sm font-medium">{value}%</span>
				</div>
			)
		}
	},
	{
		accessorKey: 'trend',
		header: 'Tendencia',
		cell: ({ row }) => (
			<Badge className="bg-green-500">{row.original.trend}</Badge>
		)
	},
	{
		accessorKey: 'districts',
		header: 'Distritos',
		cell: ({ row }) => (
			<span className="text-sm text-muted-foreground">
				{row.original.districts}
			</span>
		)
	}
]

export function SkuDetailTable() {
	const { data = [], isLoading, isError } = useSkuDetailsQuery()

	if (isError) {
		return (
			<div className="text-destructive text-sm">
				Error al cargar los detalles de SKU.
			</div>
		)
	}

	return (
		<div className="space-y-4">
			<DataTable
				isLoading={isLoading}
				data={data}
				columns={skuColumns}
				enablePagination={false}
				stickyHeader
				emptyMessage="No hay datos de SKU disponibles"
			/>
		</div>
	)
}
