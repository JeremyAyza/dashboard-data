import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useGlobalFootprintKPIsQuery() {
	return useQuery({
		queryKey: ['global-footprint-kpis'],
		queryFn: dashboardService.getGlobalFootprintKPIs
	})
}
