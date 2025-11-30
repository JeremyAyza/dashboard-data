'use client'

import { FilterBar } from '@/features/dashboard/components/filter-bar'
import { CardChartDashboard } from '../components/card-chart-dashboard'
import { GeographicAnalysisGrid } from '../../../components/shared/geographic-analysis-grid'
import { InteractiveDistrictMap } from '../../../components/shared/interactive-district-map'
import { GlobalComputeMapChart } from '../components/global-footprint/global-compute-map-chart'
import { StatsGlobalFootprint } from '../components/global-footprint/stats-global-footprint'
import { EnergyConsumptionChart } from '../components/general-overview/energy-consumption-chart'
import { CarbonEmissionsChart } from '../components/general-overview/carbon-emissions-chart'
import { EthicalRadarChart } from '../components/innovation/ethical-radar-chart'
import { ModelUsageChart } from '../components/ethical-metrics/model-usage-chart'
import { AIActivityChart } from '../components/general-overview/ai-activity-chart'
import { ActiveModelsTable } from '../components/innovation/active-models-table'
import {
	globalComputeMapResponse,
	energyConsumptionResponse,
	carbonEmissionsResponse,
	ethicalComplianceRadarResponse,
	modelUsageDistributionResponse,
	globalAIActivityResponse,
	activeModelsTableResponse
} from '../fake-data'

export function GlobalFootprintPage() {
	return (
		<div className="space-y-6">
			{/* Filters */}
			<FilterBar />

			{/* Key Metrics */}
			<StatsGlobalFootprint />

			{/* Map First - Different From Others */}
			<div className="grid gap-6 lg:grid-cols-5">
				<CardChartDashboard
					classCard="lg:col-span-3"
					title="Live Global Node Map"
					description="Real-time Infrastructure Status"
				>
					<InteractiveDistrictMap />
				</CardChartDashboard>

				<CardChartDashboard
					classCard="lg:col-span-2"
					title="Regional Compute Distribution"
					description="Power Allocation by Zone"
					data={globalComputeMapResponse}
				>
					<GlobalComputeMapChart />
				</CardChartDashboard>
			</div>

			{/* Dense 3-Column Section */}
			<div className="grid gap-6 lg:grid-cols-3">
				<CardChartDashboard
					title="Energy Consumption"
					description="Infrastructure Power Usage"
					data={energyConsumptionResponse}
				>
					<EnergyConsumptionChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Carbon Emissions Timeline"
					description="Hourly CO2 Tracking"
					data={carbonEmissionsResponse}
				>
					<CarbonEmissionsChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Compliance Metrics"
					description="Multi-dimensional View"
					data={ethicalComplianceRadarResponse}
				>
					<EthicalRadarChart />
				</CardChartDashboard>
			</div>

			{/* Geographic Grid - Standalone */}
			<CardChartDashboard
				title="Regional Performance Dashboard"
				description="Node Availability and Growth Metrics"
			>
				<GeographicAnalysisGrid />
			</CardChartDashboard>

			{/* Asymmetric Bottom Layout */}
			<div className="grid gap-6 lg:grid-cols-7">
				<CardChartDashboard
					classCard="lg:col-span-3"
					title="Global AI Activity"
					description="Aggregated Metrics"
					data={globalAIActivityResponse}
				>
					<AIActivityChart />
				</CardChartDashboard>

				<CardChartDashboard
					classCard="lg:col-span-4"
					title="Model Usage by Region"
					description="LLM, Vision, Audio Distribution"
					data={modelUsageDistributionResponse}
				>
					<ModelUsageChart />
				</CardChartDashboard>
			</div>

			{/* Table at End */}
			<CardChartDashboard
				title="Active Models by Region"
				description="Geographic Performance Matrix"
				data={activeModelsTableResponse}
			>
				<ActiveModelsTable />
			</CardChartDashboard>
		</div>
	)
}
