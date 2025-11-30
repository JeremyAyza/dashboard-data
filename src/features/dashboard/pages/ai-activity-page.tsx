'use client'

import { CardChartDashboard } from '../components/card-chart-dashboard'
import { GeographicAnalysisGrid } from '../../../components/shared/geographic-analysis-grid'
import { InteractiveDistrictMap } from '../../../components/shared/interactive-district-map'
import { FilterBar } from '../components/filter-bar'
import { AIActivityChart } from '../components/general-overview/ai-activity-chart'
import { StatsAIActivity } from '../components/general-overview/stats-ai-activity'
import { EnergyConsumptionChart } from '../components/general-overview/energy-consumption-chart'
import { TopModelsList } from '../components/general-overview/top-models-list'
import { CarbonEmissionsChart } from '../components/general-overview/carbon-emissions-chart'
import { EthicsTrendChart } from '../components/innovation/ethics-trend-chart'
import { EthicalRadarChart } from '../components/innovation/ethical-radar-chart'
import { ActiveModelsTable } from '../components/innovation/active-models-table'
import { ModelUsageChart } from '../components/ethical-metrics/model-usage-chart'
import {
	globalAIActivityResponse,
	energyConsumptionResponse,
	topPerformingModelsResponse,
	carbonEmissionsResponse,
	ethicsScoreTrendResponse,
	ethicalComplianceRadarResponse,
	activeModelsTableResponse,
	modelUsageDistributionResponse
} from '../fake-data'

export function AIActivityPage() {
	return (
		<div className="space-y-6">
			{/* Filters */}
			<FilterBar />

			{/* Key Metrics */}
			<StatsAIActivity />

			{/* Top Row - 3 Column Dense Layout */}
			<div className="grid gap-6 lg:grid-cols-3">
				<CardChartDashboard
					title="Ethics Score Evolution"
					description="Safety, Bias & Fairness Trends"
					data={ethicsScoreTrendResponse}
				>
					<EthicsTrendChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Model Usage Distribution"
					description="LLM vs Vision vs Audio"
					data={modelUsageDistributionResponse}
				>
					<ModelUsageChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Carbon Emissions"
					description="Real-time CO2 Tracking"
					data={carbonEmissionsResponse}
				>
					<CarbonEmissionsChart />
				</CardChartDashboard>
			</div>

			{/* Middle Section - 2 Column with Radar */}
			<div className="grid gap-6 lg:grid-cols-2">
				<CardChartDashboard
					title="Energy Consumption Distribution"
					description="Data Centers vs Edge vs Quantum"
					data={energyConsumptionResponse}
				>
					<EnergyConsumptionChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Ethical Compliance Comparison"
					description="Multi-dimensional Model Assessment"
					data={ethicalComplianceRadarResponse}
				>
					<EthicalRadarChart />
				</CardChartDashboard>
			</div>

			{/* Main Activity Chart - Full Width */}
			<CardChartDashboard
				title="Global AI Activity Timeline"
				description="API Requests, Compute Units, and Training Jobs"
				data={globalAIActivityResponse}
			>
				<AIActivityChart />
			</CardChartDashboard>

			{/* Complex Grid - Map + Models + Geographic */}
			<div className="grid gap-6 lg:grid-cols-7">
				<CardChartDashboard
					classCard="lg:col-span-4"
					title="Global Compute Distribution"
					description="Live Node Status Worldwide"
				>
					<InteractiveDistrictMap />
				</CardChartDashboard>

				<CardChartDashboard
					classCard="lg:col-span-3"
					title="Top Performing Models"
					description="Current Benchmark Rankings"
					data={topPerformingModelsResponse}
				>
					<TopModelsList />
				</CardChartDashboard>
			</div>

			{/* Regional Analysis */}
			<CardChartDashboard
				title="Regional Performance Metrics"
				description="Node Availability by Geographic Zone"
			>
				<GeographicAnalysisGrid />
			</CardChartDashboard>

			{/* Bottom Table - Full Width */}
			<CardChartDashboard
				title="Active AI Models Registry"
				description="Performance and Reliability Matrix"
				data={activeModelsTableResponse}
			>
				<ActiveModelsTable />
			</CardChartDashboard>
		</div>
	)
}
