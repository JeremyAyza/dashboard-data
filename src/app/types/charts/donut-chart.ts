export type DonutChartPoint = {
  key: string
  name: string
  value: number
  fill: string
}

export interface DonutChartDataset {
  data: DonutChartPoint[]
}
