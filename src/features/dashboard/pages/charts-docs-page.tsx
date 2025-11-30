'use client'

import { CardChartDashboard } from '../components/card-chart-dashboard'
import {
	LineChart,
	BarChart3,
	PieChart,
	Activity,
	Map as MapIcon,
	Table2,
	Radar,
	CircleDot
} from 'lucide-react'

const chartTypes = [
	{
		name: 'LineChart',
		icon: LineChart,
		purpose: 'Display trends and time-series data',
		dataExpected: 'Array of objects with x-axis key and multiple y-axis values',
		props: 'data, dataKeys, xAxisKey, className',
		example: 'Ethics scores over time, AI activity trends'
	},
	{
		name: 'BarChart',
		icon: BarChart3,
		purpose: 'Compare discrete categories or groups',
		dataExpected: 'Array of objects with category key and value fields',
		props: 'data, dataKeys, xAxisKey, className',
		example: 'Model usage by type, requests by region'
	},
	{
		name: 'BubbleChart',
		icon: CircleDot,
		purpose: 'Show relationships between three variables (x, y, size)',
		dataExpected: 'Array of objects with x, y, and size fields',
		props: 'data, dataKeys, xAxisKey, className',
		example: 'Energy consumption across data centers'
	},
	{
		name: 'RadarChart',
		icon: Radar,
		purpose: 'Compare multiple variables for different entities',
		dataExpected: 'Array of objects with subject/category and metric values',
		props: 'data, dataKeys, indexKey, className',
		example: 'Ethical compliance across models'
	},
	{
		name: 'DonutChart',
		icon: PieChart,
		purpose: 'Show proportions and percentage breakdowns',
		dataExpected: 'Array of objects with name and value fields',
		props: 'data, category, index, className',
		example: 'Resource efficiency, model distribution'
	},
	{
		name: 'AreaChart',
		icon: Activity,
		purpose: 'Display cumulative trends with filled areas',
		dataExpected: 'Array of objects with x-axis and stacked values',
		props: 'data, dataKeys, xAxisKey, className',
		example: 'Stacked energy consumption over time'
	},
	{
		name: 'InteractiveMap',
		icon: MapIcon,
		purpose: 'Visualize geographic data with clickable markers',
		dataExpected: 'Array of objects with lat, lng, and associated metrics',
		props: 'onDistrictClick, marker data',
		example: 'Global data center locations'
	},
	{
		name: 'GeographicGrid',
		icon: MapIcon,
		purpose: 'Display regional metrics in card grid format',
		dataExpected: 'Array of region objects with metrics',
		props: 'max (optional limit)',
		example: 'Regional performance metrics'
	},
	{
		name: 'DataTable',
		icon: Table2,
		purpose: 'Display structured data with sorting and filtering',
		dataExpected: 'Array of objects with column definitions',
		props: 'columns, data, pagination options',
		example: 'Model registry, incident logs'
	},
]

export function ChartsDocsPage() {
	return (
		<div className="space-y-6">
			{/* Header */}
			<div>
				<h1 className="text-3xl font-bold tracking-tight">Chart Components</h1>
				<p className="text-muted-foreground mt-1 text-lg">
					Visual reference guide for all chart types used in InsightOS
				</p>
			</div>

			{/* Overview */}
			<CardChartDashboard
				title="Overview"
				description="InsightOS uses 9 distinct visualization types"
				variant="gradient"
			>
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
					{chartTypes.map((chart, idx) => {
						const Icon = chart.icon
						return (
							<div
								key={idx}
								className="flex flex-col items-center gap-2 p-4 rounded-lg bg-primary/5 border border-primary/20 hover:border-primary/40 transition-all"
							>
								<Icon className="h-8 w-8 text-primary" />
								<span className="text-sm font-medium text-center">{chart.name}</span>
							</div>
						)
					})}
				</div>
			</CardChartDashboard>

			{/* Chart Details */}
			<div className="grid gap-6">
				{chartTypes.map((chart, idx) => {
					const Icon = chart.icon
					return (
						<CardChartDashboard
							key={idx}
							variant={idx % 2 === 0 ? 'default' : 'minimal'}
						>
							<div className="space-y-4">
								<div className="flex items-start gap-4">
									<div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
										<Icon className="h-6 w-6 text-primary" />
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold mb-1">{chart.name}</h3>
										<p className="text-muted-foreground">{chart.purpose}</p>
									</div>
								</div>

								<div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-border/50">
									<div>
										<h4 className="text-sm font-semibold text-foreground/80 mb-2">Data Expected</h4>
										<p className="text-sm text-muted-foreground">{chart.dataExpected}</p>
									</div>
									<div>
										<h4 className="text-sm font-semibold text-foreground/80 mb-2">Key Props</h4>
										<code className="text-xs bg-muted px-2 py-1 rounded">
											{chart.props}
										</code>
									</div>
								</div>

								<div className="pt-2">
									<h4 className="text-sm font-semibold text-foreground/80 mb-2">Use Cases</h4>
									<p className="text-sm text-muted-foreground italic">{chart.example}</p>
								</div>
							</div>
						</CardChartDashboard>
					)
				})}
			</div>
		</div>
	)
}
