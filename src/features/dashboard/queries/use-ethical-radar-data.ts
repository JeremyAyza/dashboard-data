import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useEthicalRadarQuery() {
	return useQuery({
		queryKey: ['ethical-radar'],
		queryFn: dashboardService.getEthicalComplianceRadar
	})
}
