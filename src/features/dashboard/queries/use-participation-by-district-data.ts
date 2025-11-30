import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"

export function useParticipationByDistrictQuery() {
  return useQuery({
    queryKey: ["dashboard", "participation-by-district"],
    queryFn: () => dashboardService.getParticipationByDistrict(),
  })
}
