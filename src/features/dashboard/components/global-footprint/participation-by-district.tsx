import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Treemap } from './district-treemap'
import { useParticipationByDistrictQuery } from '../../queries/use-participation-by-district-data'
import { Skeleton } from '@/components/ui/skeleton'

export const ParticipationByDistrict = () => {
	const { data, isLoading } = useParticipationByDistrictQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	return (
		<div className="grid gap-6 lg:grid-cols-3">
			<div className="lg:col-span-2">
				<Treemap data={data?.treemapData || []} />
			</div>
			<div className=" flex flex-col justify-center gap-6">
				{data?.zones.map((zone) => (
					<Card key={zone.name} className="py-2">
						<CardContent className="px-2 h-16 flex flex-col justify-between">
							{/* Fila superior */}
							<div className="flex justify-between items-start">
								<h4 className="font-semibold text-foreground">{zone.name}</h4>
								<Badge className="rounded-full py-1 text-xs" variant="outline">
									{zone.districts} Distritos
								</Badge>
							</div>

							{/* Fila inferior */}
							<div className="flex justify-between items-end">
								<p className="text-sm text-muted-foreground">Participación</p>
								<span className="text-xl font-bold text-foreground">
									{zone.participation}%
								</span>
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	)
}
