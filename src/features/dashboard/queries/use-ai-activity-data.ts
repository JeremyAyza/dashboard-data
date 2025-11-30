import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useAIActivityQuery() {
	return useQuery({
		queryKey: ['ai-activity'],
		queryFn: dashboardService.getAIActivityData
	})
}
