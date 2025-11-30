'use client'

import {
	AreaChart as RechartsAreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer
} from 'recharts'

interface AreaChartProps {
	data: any[]
	dataKeys: {
		key: string
		name: string
		color?: string
	}[]
	xAxisKey: string
	className?: string
	showGrid?: boolean
	stacked?: boolean
}

const COLORS = [
	'var(--chart-1)',
	'var(--chart-2)',
	'var(--chart-3)',
	'var(--chart-4)',
	'var(--chart-5)'
]

export function AreaChart({
	data,
	dataKeys,
	xAxisKey,
	className,
	showGrid = true,
	stacked = false
}: AreaChartProps) {
	return (
		<div className={className}>
			<ResponsiveContainer width="100%" height="100%">
				<RechartsAreaChart data={data}>
					{showGrid && (
						<CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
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
					{dataKeys.map((item, index) => (
						<Area
							key={item.key}
							type="monotone"
							dataKey={item.key}
							stackId={stacked ? '1' : undefined}
							stroke={item.color || COLORS[index % COLORS.length]}
							fill={item.color || COLORS[index % COLORS.length]}
							fillOpacity={0.3}
							strokeWidth={2}
						/>
					))}
				</RechartsAreaChart>
			</ResponsiveContainer>
		</div>
	)
}
