import type { TreemapPoint } from '@/app/types/charts/treemap'
import {
	ResponsiveContainer,
	Tooltip,
	Treemap as RechartsTreemap
} from 'recharts'

const CustomizedContent = (props: any) => {
	const { x, y, width, height, name, size } = props

	if (width < 40 || height < 40 || !size) return null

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
					{size?.toLocaleString()}
				</text>
			)}
		</g>
	)
}
interface TreemapProps {
	data: TreemapPoint[]
	formatter?: (value: number, name: string) => string
}
export function Treemap({ data = [], formatter }: TreemapProps) {
	return (
		<div className="h-[400px] w-full">
			<ResponsiveContainer width="100%" height="100%">
				<RechartsTreemap
					data={data}
					dataKey="size"
					stroke="var(--background)"
					fill="var(--chart-1)"
					content={<CustomizedContent />}
				>
					<Tooltip
						contentStyle={{
							backgroundColor: 'var(--card)',
							border: '1px solid var(--border)',
							borderRadius: '6px'
						}}
						formatter={formatter}
					/>
				</RechartsTreemap>
			</ResponsiveContainer>
		</div>
	)
}
