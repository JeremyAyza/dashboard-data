export type LineChartPoint = Record<string, string | number>

export type DataKeyLineChart<T extends LineChartPoint> = {
  key: keyof T | string
  name: string
  color: string
  strokeDasharray?: string
}

export interface LineChartDataset {
  data: LineChartPoint[]
  dataKeys: DataKeyLineChart<LineChartPoint>[]
}
