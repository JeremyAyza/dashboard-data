import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useCarbonEmissionsQuery() {
	return useQuery({
		queryKey: ['carbon-emissions'],
		queryFn: dashboardService.getCarbonEmissionsData
	})
}
