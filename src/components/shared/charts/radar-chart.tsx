'use client'

import type {
	DataKeyRadarChart,
	RadarChartPoint
} from '@/app/types/charts/radar-chart'

import {
	Legend,
	PolarAngleAxis,
	PolarGrid,
	PolarRadiusAxis,
	Radar,
	RadarChart as RechartsRadarChart,
	ResponsiveContainer
} from 'recharts'

interface RadarChartProps {
	data: RadarChartPoint[]
	dataKeys: DataKeyRadarChart<RadarChartPoint>[]
	className?: string
	showLegend?: boolean
}

const COLORS = [
	'var(--chart-1)',
	'var(--chart-2)',
	'var(--chart-3)',
	'var(--chart-4)',
	'var(--chart-5)'
]

export function RadarChart({
	data,
	dataKeys,
	className,
	showLegend = true
}: RadarChartProps) {
	return (
		<div className={className}>
			<ResponsiveContainer width="100%" height="100%">
				<RechartsRadarChart data={data}>
					<PolarGrid stroke="var(--border)" />
					<PolarAngleAxis
						dataKey="subject"
						tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
					/>
					<PolarRadiusAxis
						tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
						tickCount={5}
					/>
					{dataKeys.map((item, index) => (
						<Radar
							key={item.key}
							name={item.name}
							dataKey={item.key}
							stroke={item.color || COLORS[index % COLORS.length]}
							fill={item.color || COLORS[index % COLORS.length]}
							fillOpacity={0.1}
							strokeWidth={2}
						/>
					))}
					{showLegend && <Legend />}
				</RechartsRadarChart>
			</ResponsiveContainer>
		</div>
	)
}
