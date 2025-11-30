import {
	activeModelsTableResponse,
	carbonEmissionsResponse,
	energyConsumptionResponse,
	ethicalComplianceRadarResponse,
	ethicalMetricsKPIsResponse,
	ethicsScoreTrendResponse,
	generalOverviewKPIsResponse,
	globalAIActivityResponse,
	globalComputeMapResponse,
	globalFootprintKPIsResponse,
	incidentLogsResponse,
	innovationKPIsResponse,
	modelUsageDistributionResponse,
	resourceEfficiencyResponse,
	topPerformingModelsResponse
} from '../fake-data'

import { delay } from '@/app/helpers/delay'

import type { BubbleChartDataset } from '@/app/types/charts/bubble-chart'
import type { LineChartDataset } from '@/app/types/charts/line-chart'
import type { BarChartDataset } from '@/app/types/charts/bar-chart'
import type { DonutChartDataset } from '@/app/types/charts/donut-chart'
import type { TreemapDataset } from '@/app/types/charts/treemap'
import type { RadarChartDataset } from '@/app/types/charts/radar-chart'
import type { CompetitiveMatrixItem } from '../types/competitive-matrix'
import type { AnalysisSkuSummaryItem } from '../types/analysis-sku-summary'
import type { TopSkuSummaryItem } from '../types/top-sku-summary'
import type { Stat } from '../types/stasts'

const generateTimeDelay = () => Math.floor(Math.random() * 20 + 5) * 100

class DashboardService {
	// --- 1. AI Activity Overview ---
	async getAIActivityData(): Promise<BarChartDataset> {
		try {
			await delay(generateTimeDelay())
			return globalAIActivityResponse
		} catch (error) {
			throw new Error(`Error fetching AI activity data: ${error}`)
		}
	}

	// --- 2. Energy Consumption ---
	async getEnergyConsumptionData(): Promise<BubbleChartDataset> {
		try {
			await delay(generateTimeDelay())
			return energyConsumptionResponse
		} catch (error: any) {
			console.error('DashboardService Error:', error)
			throw new Error('Could not load energy consumption data.')
		}
	}

	// --- 3. Carbon Emissions ---
	async getCarbonEmissionsData(): Promise<LineChartDataset> {
		try {
			await delay(generateTimeDelay())
			return carbonEmissionsResponse
		} catch (error: any) {
			console.error('Error fetching carbon emissions:', error)
			throw new Error('Could not load carbon emissions data.')
		}
	}

	// --- 4. Ethics Score Trend ---
	async getEthicsScoreTrend(): Promise<LineChartDataset> {
		try {
			await delay(generateTimeDelay())
			return ethicsScoreTrendResponse
		} catch (error) {
			console.error('Error fetching ethics score trend:', error)
			throw new Error('Could not load ethics trend data.')
		}
	}

	// --- 5. Model Usage Distribution ---
	async getModelUsageData(): Promise<BarChartDataset> {
		try {
			await delay(generateTimeDelay())
			return modelUsageDistributionResponse
		} catch (error) {
			throw new Error(`Error fetching model usage data: ${error}`)
		}
	}

	// --- 6. Resource Efficiency ---
	async getResourceEfficiencyData(): Promise<{
		real: DonutChartDataset
		objective: DonutChartDataset
	}> {
		try {
			await delay(generateTimeDelay())
			return resourceEfficiencyResponse
		} catch (error: any) {
			console.error('Error fetching resource efficiency:', error)
			throw new Error('Could not load resource efficiency data.')
		}
	}

	// --- 7. Global Compute Map ---
	async getGlobalComputeMap(): Promise<TreemapDataset> {
		try {
			await delay(generateTimeDelay())
			return globalComputeMapResponse
		} catch (error: any) {
			console.error('Error fetching global compute map:', error)
			throw new Error('Could not load compute map.')
		}
	}

	// --- 8. Ethical Compliance Radar ---
	async getEthicalComplianceRadar(): Promise<RadarChartDataset> {
		try {
			await delay(generateTimeDelay())
			return ethicalComplianceRadarResponse
		} catch (error: any) {
			console.error('Error fetching ethical compliance radar:', error)
			throw new Error('Could not load compliance radar.')
		}
	}

	// --- 9. Active Models Table ---
	async getActiveModels(): Promise<CompetitiveMatrixItem[]> {
		try {
			await delay(generateTimeDelay())
			return activeModelsTableResponse
		} catch (error) {
			console.error('Error fetching active models:', error)
			throw new Error('Could not load active models.')
		}
	}

	// --- 10. Incident Logs ---
	async getIncidentLogs(): Promise<AnalysisSkuSummaryItem[]> {
		try {
			await delay(generateTimeDelay())
			return incidentLogsResponse
		} catch (error) {
			console.error('Error fetching incident logs:', error)
			throw new Error('Could not load incident logs.')
		}
	}

	// --- 11. Top Performing Models ---
	async getTopPerformingModels(): Promise<TopSkuSummaryItem[]> {
		try {
			await delay(generateTimeDelay())
			return topPerformingModelsResponse
		} catch (error) {
			console.error('Error fetching top models:', error)
			throw new Error('Could not load top models.')
		}
	}

	// --- 12. General Overview KPIs ---
	async getGeneralOverviewKPIs(): Promise<Stat[]> {
		try {
			await delay(generateTimeDelay())
			return generalOverviewKPIsResponse
		} catch (error) {
			console.error('Error fetching general KPIs:', error)
			throw new Error('Could not load general KPIs.')
		}
	}

	// --- 13. Global Footprint KPIs ---
	async getGlobalFootprintKPIs(): Promise<Stat[]> {
		try {
			await delay(generateTimeDelay())
			return globalFootprintKPIsResponse
		} catch (error) {
			console.error('Error fetching footprint KPIs:', error)
			throw new Error('Could not load footprint KPIs.')
		}
	}

	// --- 14. Ethical Metrics KPIs ---
	async getEthicalMetricsKPIs(): Promise<Stat[]> {
		try {
			await delay(generateTimeDelay())
			return ethicalMetricsKPIsResponse
		} catch (error) {
			console.error('Error fetching ethical KPIs:', error)
			throw new Error('Could not load ethical KPIs.')
		}
	}

	// --- 15. Innovation KPIs ---
	async getInnovationKPIs(): Promise<Stat[]> {
		try {
			await delay(generateTimeDelay())
			return innovationKPIsResponse
		} catch (error) {
			console.error('Error fetching innovation KPIs:', error)
			throw new Error('Could not load innovation KPIs.')
		}
	}
}

export const dashboardService = new DashboardService()
