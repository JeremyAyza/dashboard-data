import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"
// biome-ignore lint/style/useImportType: <explanation>
import { LineChartDataset } from "@/app/types/charts/line-chart"

export const useCompetitorEvolutionQuery = () => {
  return useQuery<LineChartDataset, Error>({
    queryKey: ["dashboard", "competitor-evolution"],
    queryFn: () => dashboardService.getCompetitorEvolution(),
  })
}
