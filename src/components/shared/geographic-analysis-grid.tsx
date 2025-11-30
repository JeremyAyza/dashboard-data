import { TrendIndicator } from '@/components/shared/trend-indicator'

const regionData = [
	{
		name: 'North America',
		coverage: 95,
		stores: 1247,
		trend: { value: '+8.2%', type: 'positive' as const }
	},
	{
		name: 'Europe',
		coverage: 92,
		stores: 1089,
		trend: { value: '+6.5%', type: 'positive' as const }
	},
	{
		name: 'Asia Pacific',
		coverage: 88,
		stores: 2134,
		trend: { value: '+12.3%', type: 'positive' as const }
	},
	{
		name: 'South America',
		coverage: 78,
		stores: 456,
		trend: { value: '+4.1%', type: 'positive' as const }
	},
	{
		name: 'Middle East',
		coverage: 82,
		stores: 678,
		trend: { value: '+7.8%', type: 'positive' as const }
	},
	{
		name: 'Africa',
		coverage: 65,
		stores: 234,
		trend: { value: '+15.2%', type: 'positive' as const }
	},
	{
		name: 'Australia',
		coverage: 89,
		stores: 345,
		trend: { value: '+5.6%', type: 'positive' as const }
	},
	{
		name: 'Central Asia',
		coverage: 71,
		stores: 289,
		trend: { value: '+9.4%', type: 'positive' as const }
	},
	{
		name: 'Eastern Europe',
		coverage: 76,
		stores: 512,
		trend: { value: '+3.7%', type: 'positive' as const }
	},
	{
		name: 'Southeast Asia',
		coverage: 85,
		stores: 823,
		trend: { value: '+11.2%', type: 'positive' as const }
	},
	{
		name: 'Nordic Region',
		coverage: 94,
		stores: 287,
		trend: { value: '+6.9%', type: 'positive' as const }
	},
	{
		name: 'Caribbean',
		coverage: 68,
		stores: 145,
		trend: { value: '+4.5%', type: 'positive' as const }
	},
	{
		name: 'Central America',
		coverage: 72,
		stores: 198,
		trend: { value: '+8.1%', type: 'positive' as const }
	},
	{
		name: 'South Asia',
		coverage: 81,
		stores: 1567,
		trend: { value: '+14.3%', type: 'positive' as const }
	},
	{
		name: 'Western Europe',
		coverage: 96,
		stores: 891,
		trend: { value: '+5.2%', type: 'positive' as const }
	}
]
export function GeographicAnalysisGrid({ max = 0 }: { max?: number }) {
	const regions = max ? regionData.slice(0, max) : regionData

	return (
		<div className="grid grid-cols-3 md:grid-cols-4  xl:grid-cols-5 gap-3">
			{regions.map((region) => (
				<div
					key={region.name}
					className="p-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors"
				>
					<div className="space-y-1">
						<h4 className="font-semibold text-sm text-foreground">
							{region.name}
						</h4>
						<p className="text-muted-foreground text-xs">Node Availability</p>
						<div className="flex items-baseline justify-between">
							<span className="text-lg font-bold text-foreground">
								{region.coverage}%
							</span>
							<TrendIndicator
								value={region.trend.value}
								type={region.trend.type}
								showIcon={false}
							/>
						</div>
						<p className="text-xs text-muted-foreground">
							{region.stores} active nodes
						</p>
					</div>
				</div>
			))}
		</div>
	)
}
