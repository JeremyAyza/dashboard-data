'use client'

import { cn } from '@/app/lib/utils'
import { CardContent } from '@/components/ui/card'
import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent
} from '@/components/ui/chart'
import type { DonutChartPoint } from '@/app/types/charts/donut-chart'
import { LabelList, Legend, Pie, PieChart, ResponsiveContainer } from 'recharts'

interface DonutChartProps {
	data: DonutChartPoint[]
	className?: string
	innerRadius?: number
	outerRadius?: number
	showLegend?: boolean
}

export function DonutChart({
	data,
	className,
	innerRadius = 60,
	outerRadius = 100,
	showLegend = true
}: DonutChartProps) {
	// Calcular configuración para ChartContainer
	const chartConfig = data.reduce(
		(acc, item) => {
			acc[item.key] = {
				label: item.name,
				color: item.fill || 'var(--chart-1)' // fallback color
			}
			return acc
		},
		{} as Record<string, { label: string; color?: string }>
	)
	const total = data.reduce((acc, item) => acc + item.value, 0)
	if (total === 0) return null

	const formatter = (value: any) => {
		const num = typeof value === 'number' ? value : 0
		return `${((num / total) * 100).toFixed(2)}%`
	}

	return (
		<div className={cn('', className)}>
			<ResponsiveContainer width="100%" height={250}>
				<CardContent className="flex-1 pb-0">
					<ChartContainer
						config={chartConfig}
						className="mx-auto aspect-square max-h-[250px] [&_.recharts-text]:fill-background"
					>
						<PieChart>
							<ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
							<Pie
								data={data}
								dataKey="value"
								nameKey="name"
								innerRadius={innerRadius}
								outerRadius={outerRadius}
								paddingAngle={2}
							>
								{/* Etiquetas (usamos name en lugar de valor crudo) */}
								<LabelList
									dataKey="value"
									className="fill-background"
									stroke="none"
									fontSize={11}
									formatter={formatter}
								/>
							</Pie>

							{showLegend && (
								<Legend
									iconType="circle"
									fontSize={12}
									iconSize={12}
									wrapperStyle={{ paddingTop: '1rem' }}
								/>
							)}
						</PieChart>
					</ChartContainer>
				</CardContent>
			</ResponsiveContainer>
		</div>
	)
}
