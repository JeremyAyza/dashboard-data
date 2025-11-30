import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboard.service'

export function useIncidentLogsQuery() {
	return useQuery({
		queryKey: ['incident-logs'],
		queryFn: dashboardService.getIncidentLogs
	})
}
