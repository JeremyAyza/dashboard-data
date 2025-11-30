// features/dashboard/types/bar-chart.ts

export type BarChartPoint = Record<string, string | number>

export type DataKeyBarChart = {
  key: keyof BarChartPoint
  name: string
  color: string
  stackId?: string
}

export interface BarChartDataset {
  data: BarChartPoint[]
  dataKeys: DataKeyBarChart[]
}
