export type StatChangeType = "positive" | "negative" | "neutral"

export interface Stat {
  id: string
  label: string
  value: string
  change: {
    value: string
    type: StatChangeType
  }
  icon: string // usaremos el nombre del ícono (ej: "TrendingUp")
  iconColor: string
}
