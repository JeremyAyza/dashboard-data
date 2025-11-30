'use client'

import { DataTable } from '@/components/shared/data-table'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import type { ColumnDef } from '@tanstack/react-table'
import { useCompetitiveMatrixQuery } from '../../queries/use-competitive-matrix'
const columns: ColumnDef<(typeof competitiveData)[0]>[] = [
	{
		accessorKey: 'rank',
		header: 'Producto (SKU)',
		cell: ({ row }) => {
			const { rank, brand } = row.original
			return (
				<div className="flex items-center space-x-3">
					<div className="flex h-6 w-6 items-center justify-center rounded bg-muted text-xs font-medium">
						#{rank}
					</div>
					<span className="text-sm font-medium">{brand}</span>
				</div>
			)
		}
	},
	{
		accessorKey: 'stores',
		header: 'Tiendas'
	},
	{
		accessorKey: 'skus',
		header: 'SKUs'
	},
	{
		accessorKey: 'penetration',
		header: 'Penetración',
		cell: ({ row: { original } }) => {
			return (
				<div className="flex flex-row gap-4 items-center min-w-40">
					<Progress
						value={original.penetration}
						color="primary"
						className="w-[80%]"
					/>
					<span className=" text-xs ">{original.penetration}%</span>
				</div>
			)
		}
	},
	{
		accessorKey: 'avgPrice',
		header: 'Precio promedio',
		cell: ({ row: { original } }) => (
			<span className="text-sm font-medium">{original.avgPrice}</span>
		)
	},
	{
		accessorKey: 'strength',
		header: 'Fortaleza',
		cell: ({ row: { original } }) => (
			<Badge variant="outline" className="w-24">
				{original.strength}
			</Badge>
		)
	},
	{
		accessorKey: 'trend',
		header: 'Tendencia',
		cell: ({ row }) => {
			const { trend } = row.original
			return <Badge className="bg-green-600 w-16">{trend}</Badge>
		}
	}
]

const competitiveData = [
	{
		rank: 1,
		brand: 'Mi marca',
		stores: 2847,
		skus: 127,
		penetration: 75,
		avgPrice: 'S/4.5',
		strength: 'Cobertura',
		trend: '+8.2%'
	},
	{
		rank: 2,
		brand: 'Competidor A',
		stores: 1820,
		skus: 89,
		penetration: 75,
		avgPrice: 'S/4.2',
		strength: 'Precio',
		trend: '+8.2%'
	},
	{
		rank: 3,
		brand: 'Competidor B',
		stores: 1245,
		skus: 76,
		penetration: 75,
		avgPrice: 'S/3.8',
		strength: 'Innovación',
		trend: '+8.2%'
	}
]

export const CompetitiveMatrix = () => {
	const { data = [], isLoading, error } = useCompetitiveMatrixQuery()

	if (error) {
		return <div className="text-destructive text-sm">{error.message}</div>
	}

	return (
		<DataTable
			data={data}
			columns={columns}
			enablePagination={false}
			isLoading={isLoading}
		/>
	)
}
