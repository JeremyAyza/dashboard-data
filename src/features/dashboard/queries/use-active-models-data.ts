import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useActiveModelsQuery() {
	return useQuery({
		queryKey: ['active-models'],
		queryFn: dashboardService.getActiveModels
	})
}
