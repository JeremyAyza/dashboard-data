import { LineChart } from '@/components/shared/charts/line-chart'
import { useCompetitorEvolutionQuery } from '../../queries/use-competitor-evolution'
import { Skeleton } from '@/components/ui/skeleton'

export const EvolutionParticipationByCompetitor = () => {
	const { data, isLoading, isError } = useCompetitorEvolutionQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error al cargar los datos.</div>
		)
	}

	return (
		<LineChart
			data={data.data}
			dataKeys={data.dataKeys}
			xAxisKey="month"
			type="linear"
			showLegend={true}
			strokeWidth={2}
			showGrid={true}
			dot={true}
			className="h-[300px]"
		/>
	)
}
