import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"
import type { RadarChartDataset } from "@/app/types/charts/radar-chart"

export const useSalesParticipationStoresQuery = () => {
  return useQuery<RadarChartDataset, Error>({
    queryKey: ["dashboard", "sales-participation-stores"],
    queryFn: () => dashboardService.getSalesParticipationStores(),
  })
}
