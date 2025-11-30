import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useInnovationKPIsQuery() {
	return useQuery({
		queryKey: ['innovation-kpis'],
		queryFn: dashboardService.getInnovationKPIs
	})
}
