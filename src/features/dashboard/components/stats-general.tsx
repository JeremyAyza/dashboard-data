import { KpiGrid } from '@/components/shared/kpi-grid'
import { StatCard } from '@/components/shared/stat-card'
import { getIconComponent } from '@/app/lib/get-icon'
import { Skeleton } from '@/components/ui/skeleton'
import type { UseQueryResult } from '@tanstack/react-query'
import type { Stat } from '../types/stasts'
import { DevDataOpener } from '@/components/shared/dev-data-opener'

export const StatsGeneral = ({
	useQueryData,
	columns = 4
}: {
	useQueryData: () => UseQueryResult<Stat[], unknown>
	columns?: 4 | 3 | 2 | 5
}) => {
	const { data, isLoading, isError } = useQueryData()

	if (isLoading) {
		return (
			<KpiGrid columns={columns} className="gap-6">
				{Array.from({ length: columns }).map((_, idx) => (
					<Skeleton
						key={idx}
						className="h-[140px] border-gray-200 border  shadow-sm"
					/>
				))}
			</KpiGrid>
		)
	}

	if (isError || !data) {
		return (
			<div className="text-sm text-red-500">Error al cargar estadísticas</div>
		)
	}

	return (
		<>
			<KpiGrid columns={columns} className="gap-6">
				{data.map((stat) => {
					const Icon = getIconComponent(stat.icon)
					return (
						<StatCard
							key={stat.id}
							label={stat.label}
							value={stat.value}
							change={stat.change}
							icon={Icon}
							iconColor={stat.iconColor}
						/>
					)
				})}
			</KpiGrid>
			<div className="relative w-full ">
				<DevDataOpener data={data} className="absolute  right-2 -top-18" />
			</div>
		</>
	)
}
