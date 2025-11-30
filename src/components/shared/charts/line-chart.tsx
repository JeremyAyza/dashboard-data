import type {
	DataKeyLineChart,
	LineChartPoint
} from '@/app/types/charts/line-chart'
import {
	CartesianGrid,
	Legend,
	Line,
	LineChart as RechartsLineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis
} from 'recharts'

type TypeLineCart =
	| 'basis'
	| 'basisClosed'
	| 'basisOpen'
	| 'bumpX'
	| 'bumpY'
	| 'bump'
	| 'linear'
	| 'linearClosed'
	| 'natural'
	| 'monotoneX'
	| 'monotoneY'
	| 'monotone'
	| 'step'
	| 'stepBefore'
	| 'stepAfter'
	| undefined

interface LineChartProps {
	data: LineChartPoint[]
	dataKeys: DataKeyLineChart<LineChartPoint>[]
	xAxisKey: keyof LineChartPoint | string
	yAxisKey?: keyof LineChartPoint | string
	className?: string
	showGrid?: boolean
	strokeWidth?: number
	showLegend?: boolean
	type?: TypeLineCart
	dot?: boolean
}
const COLORS = [
	'var(--chart-1)',
	'var(--chart-2)',
	'var(--chart-3)',
	'var(--chart-4)',
	'var(--chart-5)'
]

export function LineChart({
	data,
	dataKeys,
	xAxisKey,
	yAxisKey,
	className,
	showGrid = true,
	showLegend = false,
	strokeWidth = 2,
	type = 'linear',
	dot = false
}: LineChartProps) {
	return (
		<div className={className}>
			<ResponsiveContainer width="100%" height="100%">
				<RechartsLineChart data={data}>
					{showGrid && (
						<CartesianGrid
							strokeDasharray="3 3"
							stroke="var(--border)"
							opacity={0.7}
						/>
					)}
					<XAxis
						stroke="var(--muted-foreground)"
						fontSize={12}
						tickLine={false}
						axisLine={false}
						{...(xAxisKey ? { dataKey: xAxisKey } : {})}
					/>
					<YAxis
						stroke="var(--muted-foreground)"
						fontSize={12}
						tickLine={false}
						axisLine={false}
						{...(yAxisKey ? { dataKey: yAxisKey } : {})}
						// tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
					/>
					<Tooltip
						contentStyle={{
							backgroundColor: 'var(--popover)',
							border: '1px solid var(--border)',
							borderRadius: '8px',
							padding: '8px 12px'
						}}
						labelStyle={{
							color: 'var(--popover-foreground)',
							fontWeight: 500
						}}
						// formatter={(value: any) => [value.toLocaleString(), '']}
					/>
					{showLegend && <Legend iconType="circle" />}
					{dataKeys.map((item, index) => (
						<Line
							key={item.key}
							type={type}
							name={item.name}
							dataKey={item.key}
							stroke={item.color || COLORS[index % COLORS.length]}
							strokeWidth={strokeWidth}
							dot={dot}
							activeDot={{ r: 6, strokeWidth: 0 }}
						/>
					))}
				</RechartsLineChart>
			</ResponsiveContainer>
		</div>
	)
}
