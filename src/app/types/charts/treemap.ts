export type TreemapPoint = {
  name: string
  size: number
  fill: string
}

export type ZoneSummary = {
  name: string
  districts: number
  participation: number
}

export interface TreemapDataset {
  treemapData: TreemapPoint[]
  zones: ZoneSummary[]
}
