import { useAnalysisStatsQuery } from '../../queries/use-stats-dashboard'
import { StatsGeneral } from '../stats-general'

export const StatsSkuAnalysis = () => {
	return <StatsGeneral useQueryData={useAnalysisStatsQuery} />
}
