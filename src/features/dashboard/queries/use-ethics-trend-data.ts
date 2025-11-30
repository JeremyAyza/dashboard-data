import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useEthicsTrendQuery() {
	return useQuery({
		queryKey: ['ethics-trend'],
		queryFn: dashboardService.getEthicsScoreTrend
	})
}
