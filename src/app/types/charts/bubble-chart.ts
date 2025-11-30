// features/dashboard/types.ts

// Añadir este tipo para el bubble chart
export type BubblePoint = {
  x: number
  y: number
  z: number
}

export type DataKeysBubbleChart = {
  key: keyof BubblePoint | string /* key of BubblePoint or a string */
  name: string
  color: string
  shape?: string
}

export interface BubbleChartDataset {
  data: Record<string, BubblePoint[]>
  dataKeys: DataKeysBubbleChart[]
}
