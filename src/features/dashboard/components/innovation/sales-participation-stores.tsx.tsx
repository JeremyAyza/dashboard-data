import { RadarChart } from '@/components/shared/charts/radar-chart'
import { Skeleton } from '@/components/ui/skeleton'
import { useSalesParticipationStoresQuery } from '../../queries/use-sales-participation-stores'

export const SalesParticipationStores = () => {
	const { data, isLoading, isError } = useSalesParticipationStoresQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error al cargar los datos.</div>
		)
	}

	return (
		<RadarChart
			data={data.data}
			dataKeys={data.dataKeys}
			className="h-[300px]"
		/>
	)
}
