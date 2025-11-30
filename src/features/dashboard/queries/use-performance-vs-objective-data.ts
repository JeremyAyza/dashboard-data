import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.service"

export function usePerformanceVsObjectiveQuery() {
  return useQuery({
    queryKey: ["dashboard", "performance-vs-objective"],
    queryFn: () => dashboardService.getPerformanceVsObjectiveData(),
  })
}
