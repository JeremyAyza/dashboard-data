import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"

export function useParticipationBySkuQuery() {
  return useQuery({
    queryKey: ["dashboard", "sku-participation"],
    queryFn: () => dashboardService.getParticipationBySkuData(),
  })
}
