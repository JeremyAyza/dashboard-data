import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useResourceEfficiencyQuery() {
	return useQuery({
		queryKey: ['resource-efficiency'],
		queryFn: dashboardService.getResourceEfficiencyData
	})
}
