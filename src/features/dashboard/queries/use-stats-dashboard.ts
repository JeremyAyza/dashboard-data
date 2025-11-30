import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"

export const useStatsGeneralOverviewQuery = () => {
  return useQuery({
    queryKey: ["stats-general-overview"],
    queryFn: () => dashboardService.getGeneralOverviewStats(),
  })
}

export const useCompetitionStatsQuery = () => {
  return useQuery({
    queryKey: ["stats-competition"],
    queryFn: () => dashboardService.getCompetitionStats(),
  })
}

export const useDistrictMapStatsQuery = () => {
  return useQuery({
    queryKey: ["stats-district-map"],
    queryFn: () => dashboardService.getDistrictMapStats(),
  })
}

export const useAnalysisStatsQuery = () => {
  return useQuery({
    queryKey: ["stats-analysis-sku"],
    queryFn: () => dashboardService.getAnalysisStats(),
  })
}
