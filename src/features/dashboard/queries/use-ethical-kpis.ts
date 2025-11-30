import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useEthicalKPIsQuery() {
	return useQuery({
		queryKey: ['ethical-kpis'],
		queryFn: dashboardService.getEthicalMetricsKPIs
	})
}
