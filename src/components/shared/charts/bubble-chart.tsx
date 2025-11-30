import type {
	BubblePoint,
	DataKeysBubbleChart
} from '@/app/types/charts/bubble-chart'
import {
	CartesianGrid,
	Legend,
	ResponsiveContainer,
	Scatter,
	ScatterChart,
	XAxis,
	YAxis,
	ZAxis
} from 'recharts'

interface BubbleChartProps {
	data: Record<string, BubblePoint[]>
	title?: string
	description?: string
	xAxisLabel?: string
	yAxisLabel?: string
	zRange?: [number, number]
	dataKeys?: DataKeysBubbleChart[]
	className?: string
	xUnit?: string
	yUnit?: string
}

export function BubbleChart({
	data,
	xAxisLabel,
	yAxisLabel,
	dataKeys = [],
	zRange = [0, 1000],
	xUnit,
	yUnit,
	className
}: BubbleChartProps) {
	// Group data by category

	return (
		<div className={className}>
			<ResponsiveContainer width="100%" height="100%">
				<ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
					<CartesianGrid
						strokeDasharray="3 3"
						stroke="var(--border)"
						opacity={0.7}
					/>
					<XAxis
						type="number"
						dataKey="x"
						name={xAxisLabel}
						domain={[0, 'auto']}
						unit={xUnit}
						// scale="log"
						// tickFormatter={(value) => `${value}%`}
						// label={{
						// 	value: xAxisLabel,
						// 	position: 'bottom',
						// 	offset: 40,
						// 	style: { fill: 'var(--muted-foreground)', fontSize: 12 }
						// }}
						stroke="var(--muted-foreground)"
					/>
					<YAxis
						type="number"
						dataKey="y"
						unit={yUnit}
						name={yAxisLabel}
						// tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
						// label={{
						// 	value: yAxisLabel,
						// 	angle: -90,
						// 	position: 'left',
						// 	offset: 40,
						// 	style: { fill: 'var(--muted-foreground)', fontSize: 12 }
						// }}
						stroke="var(--muted-foreground)"
					/>
					<ZAxis
						type="number"
						dataKey="z"
						range={zRange} // 🔧 Rango de tamaño de las burbujas (ajustable)
						name="Tamaño"
					/>
					{/* <Tooltip
						content={<CustomTooltip />}
						cursor={{ strokeDasharray: '3 3' }}
					/> */}

					{dataKeys.map((item) => (
						<Scatter
							key={item.key}
							name={item.name}
							data={data[item.key]}
							fill={item.color}
							fillOpacity={0.7}
						/>
					))}
					<Legend
						verticalAlign="bottom"
						// wrapperStyle={{ borderTop: '1px solid red' }}
						height={16}
						iconType="circle"
						align="center"
						// wrapperStyle={{ paddingBottom: '20px' }}
					/>
				</ScatterChart>
			</ResponsiveContainer>
		</div>
	)
}
