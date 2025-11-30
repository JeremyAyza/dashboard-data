// src/features/dashboard/components/StatsCompetition.tsx

import { useCompetitionStatsQuery } from '../../queries/use-stats-dashboard'
import { StatsGeneral } from '../stats-general'

export const StatsCompetition = () => {
	return <StatsGeneral useQueryData={useCompetitionStatsQuery} />
}
