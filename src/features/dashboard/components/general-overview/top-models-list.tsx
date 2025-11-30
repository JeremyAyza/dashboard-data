'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { useTopModelsQuery } from '../../queries/use-top-models-data'
import { ProgressBar } from '@/components/shared/progress-bar'

export function TopModelsList() {
	const { data, isLoading, isError } = useTopModelsQuery()

	if (isLoading) {
		return <Skeleton className="h-[300px] w-full rounded-md" />
	}

	if (isError || !data) {
		return (
			<div className="text-destructive text-sm">Error loading data.</div>
		)
	}

	return (
		<div className="space-y-4">
			{data.map((item) => (
				<div key={item.name} className="space-y-1">
					<div className="flex justify-between text-sm">
						<span className="font-medium">{item.name}</span>
						<span className="text-muted-foreground">{item.value}/100</span>
					</div>
					<ProgressBar value={item.percentage} />
				</div>
			))}
		</div>
	)
}
