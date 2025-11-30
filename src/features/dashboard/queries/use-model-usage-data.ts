import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useModelUsageQuery() {
	return useQuery({
		queryKey: ['model-usage'],
		queryFn: dashboardService.getModelUsageData
	})
}
