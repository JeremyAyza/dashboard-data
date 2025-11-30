import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"
import type { TopSkuSummaryItem } from "../types/top-sku-summary"

export const useTopSkusQuery = () => {
  return useQuery<TopSkuSummaryItem[], Error>({
    queryKey: ["dashboard", "top-skus"],
    queryFn: () => dashboardService.getTopSkus(),
  })
}
