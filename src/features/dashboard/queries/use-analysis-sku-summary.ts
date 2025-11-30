import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"
import type { AnalysisSkuSummaryItem } from "../types/analysis-sku-summary"

export const useSkuDetailsQuery = () => {
  return useQuery<AnalysisSkuSummaryItem[], Error>({
    queryKey: ["dashboard", "sku-details"],
    queryFn: () => dashboardService.getSkuDetails(),
  })
}
