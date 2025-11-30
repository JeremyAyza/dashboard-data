import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useEnergyConsumptionQuery() {
	return useQuery({
		queryKey: ['energy-consumption'],
		queryFn: dashboardService.getEnergyConsumptionData
	})
}
