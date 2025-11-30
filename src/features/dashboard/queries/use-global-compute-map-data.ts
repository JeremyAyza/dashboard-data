import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useGlobalComputeMapQuery() {
	return useQuery({
		queryKey: ['global-compute-map'],
		queryFn: dashboardService.getGlobalComputeMap
	})
}
