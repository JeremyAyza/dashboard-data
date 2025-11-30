export type RadarChartPoint = Record<string, string | number>

export type DataKeyRadarChart<T extends RadarChartPoint> = {
  key: keyof T | string
  name: string
  color: string
}

export interface RadarChartDataset {
  data: RadarChartPoint[]
  dataKeys: DataKeyRadarChart<RadarChartPoint>[]
}
