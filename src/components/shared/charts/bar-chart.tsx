'use client'

import type {
	BarChartPoint,
	DataKeyBarChart
} from '@/app/types/charts/bar-chart'

import {
	Bar,
	CartesianGrid,
	Legend,
	BarChart as RechartsBarChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis
} from 'recharts'

interface BarChartProps {
	data: BarChartPoint[]
	dataKeys: DataKeyBarChart[]
	xAxisKey: string
	className?: string
	showGrid?: boolean
	showLegend?: boolean
}

const COLORS = [
	'var(--chart-1)',
	'var(--chart-2)',
	'var(--chart-3)',
	'var(--chart-4)',
	'var(--chart-5)'
]

export function BarChart({
	data,
	dataKeys,
	xAxisKey,
	className,
	showGrid = true,
	showLegend = true
}: BarChartProps) {
	return (
		<div className={className}>
			<ResponsiveContainer width="100%" height="100%">
				<RechartsBarChart data={data}>
					{showGrid && (
						<CartesianGrid
							strokeDasharray="3 3"
							stroke="var(--border)"
							vertical={false}
						/>
					)}
					<XAxis
						dataKey={xAxisKey}
						stroke="var(--muted-foreground)"
						fontSize={12}
						tickLine={false}
						axisLine={false}
					/>
					<YAxis
						stroke="var(--muted-foreground)"
						fontSize={12}
						tickLine={false}
						axisLine={false}
					/>
					<Tooltip
						contentStyle={{
							backgroundColor: 'var(--card)',
							border: '1px solid var(--border)',
							borderRadius: '6px'
						}}
					/>
					{showLegend && <Legend iconType="circle" />}
					{dataKeys.map((item, index) => (
						<Bar
							maxBarSize={50}
							key={item.key}
							dataKey={item.key}
							stackId={item.stackId}
							name={item.name}
							fill={item.color || COLORS[index % COLORS.length]}
							radius={[2, 2, 0, 0]}
						/>
					))}
				</RechartsBarChart>
			</ResponsiveContainer>
		</div>
	)
}
