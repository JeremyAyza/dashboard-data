import type { TreemapPoint } from '@/app/types/charts/treemap'
import {
	ResponsiveContainer,
	Tooltip,
	Treemap as RechartsTreemap
} from 'recharts'

const CustomizedContent = (props: any) => {
	const { x, y, width, height, name, value } = props

	if (width < 40 || height < 40 || !value) return null

	return (
		<g>
			<rect
				x={x}
				y={y}
				width={width}
				height={height}
				style={{
					fill: props.fill,
					stroke: 'var(--background)',
					strokeWidth: 2
				}}
			/>
			<text
				x={x + width / 2}
				y={y + height / 2}
				textAnchor="middle"
				fill="var(--background)"
				fontSize={width > 80 ? 14 : 12}
				fontWeight="600"
			>
				{name}
			</text>
			{width > 100 && (
				<text
					x={x + width / 2}
					y={y + height / 2 + 18}
					textAnchor="middle"
					fill="var(--background)"
					fontSize={10}
					opacity={0.8}
				>
					{value?.toLocaleString()}
				</text>
			)}
		</g>
	)
}

const CustomTooltip = ({ active, payload, formatter }: any) => {
	if (active && payload && payload.length) {
		const data = payload[0].payload
		return (
			<div className="rounded-md border bg-popover px-3 py-2 text-popover-foreground shadow-sm">
				<p className="text-sm font-medium">{data.name}</p>
				<p className="text-xs text-muted-foreground">
					{formatter ? formatter(data.value, data.name) : data.value?.toLocaleString()}
				</p>
			</div>
		)
	}
	return null
}

interface TreemapProps {
	data: TreemapPoint[]
	dataKey: string
	formatter?: (value: number, name: string) => string
	className?: string
}

export function Treemap({ data = [], dataKey, formatter, className }: TreemapProps) {
	return (
		<div className={`h-[400px] w-full ${className || ''}`}>
			<ResponsiveContainer width="100%" height="100%">
				<RechartsTreemap
					data={data}
					dataKey={dataKey}
					stroke="var(--background)"
					fill="var(--chart-1)"
					content={<CustomizedContent />}
				>
					<Tooltip
						content={<CustomTooltip formatter={formatter} />}
					/>
				</RechartsTreemap>
			</ResponsiveContainer>
		</div>
	)
}
