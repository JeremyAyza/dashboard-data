import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useGeneralKPIsQuery() {
	return useQuery({
		queryKey: ['general-kpis'],
		queryFn: dashboardService.getGeneralOverviewKPIs
	})
}
