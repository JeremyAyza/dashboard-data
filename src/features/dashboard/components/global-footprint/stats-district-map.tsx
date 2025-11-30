import { useDistrictMapStatsQuery } from '../../queries/use-stats-dashboard'
import { StatsGeneral } from '../stats-general'

export const StatsDistrictMap = () => {
	return <StatsGeneral useQueryData={useDistrictMapStatsQuery} />
}
