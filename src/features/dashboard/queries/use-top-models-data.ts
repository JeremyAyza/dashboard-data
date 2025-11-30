import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useTopModelsQuery() {
	return useQuery({
		queryKey: ['top-models'],
		queryFn: dashboardService.getTopPerformingModels
	})
}
