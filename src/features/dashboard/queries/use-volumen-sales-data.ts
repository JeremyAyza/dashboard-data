import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"

export function useVolumeSalesQuery() {
  return useQuery({
    queryKey: ["dashboard", "volume-sales"],
    queryFn: () => dashboardService.getVolumeSalesData(),
  })
}
