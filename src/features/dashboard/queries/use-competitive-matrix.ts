import { useQuery } from "@tanstack/react-query"
import type { CompetitiveMatrixItem } from "../types/competitive-matrix"
import { dashboardService } from "../services/dashboard.service"

export const useCompetitiveMatrixQuery = () => {
  return useQuery<CompetitiveMatrixItem[], Error>({
    queryKey: ["dashboard", "competitive-matrix"],
    queryFn: () => dashboardService.getCompetitiveMatrix(),
  })
}
