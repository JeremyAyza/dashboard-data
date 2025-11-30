'use client'
import { FilterBar } from '@/features/dashboard/components/filter-bar'
import { CardChartDashboard } from '../components/card-chart-dashboard'
import { ActiveModelsTable } from '../components/innovation/active-models-table'
import { EthicsTrendChart } from '../components/innovation/ethics-trend-chart'
import { EthicalRadarChart } from '../components/innovation/ethical-radar-chart'
import { StatsInnovation } from '../components/innovation/stats-innovation'
import { AIActivityChart } from '../components/general-overview/ai-activity-chart'
import { EnergyConsumptionChart } from '../components/general-overview/energy-consumption-chart'
import { ModelUsageChart } from '../components/ethical-metrics/model-usage-chart'
import { ResourceEfficiencyChart } from '../components/ethical-metrics/resource-efficiency-chart'
import { GlobalComputeMapChart } from '../components/global-footprint/global-compute-map-chart'
import { InteractiveDistrictMap } from '../../../components/shared/interactive-district-map'
import {
	activeModelsTableResponse,
	ethicsScoreTrendResponse,
	ethicalComplianceRadarResponse,
	globalAIActivityResponse,
	energyConsumptionResponse,
	modelUsageDistributionResponse,
	resourceEfficiencyResponse,
	globalComputeMapResponse
} from '../fake-data'

export function InnovationPage() {
	return (
		<div className="space-y-6">
			{/* Filters */}
			<FilterBar />

			{/* Key Metrics */}
			<StatsInnovation />

			{/* Asymmetric Top Layout - 1 Large + 2 Small */}
			<div className="grid gap-6 lg:grid-cols-3">
				<CardChartDashboard
					classCard="lg:col-span-2"
					title="Global AI Activity Trends"
					description="Requests, Compute Units, and Training Jobs"
					data={globalAIActivityResponse}
				>
					<AIActivityChart />
				</CardChartDashboard>

				<div className="space-y-6">
					<CardChartDashboard
						title="Model Distribution"
						description="By Type"
						data={modelUsageDistributionResponse}
					>
						<ModelUsageChart />
					</CardChartDashboard>

					<CardChartDashboard
						title="Efficiency Metrics"
						description="Resource Usage"
						data={resourceEfficiencyResponse}
					>
						<ResourceEfficiencyChart />
					</CardChartDashboard>
				</div>
			</div>

			{/* World Map - Full Width */}
			<CardChartDashboard
				title="Global Innovation Hubs"
				description="Active Research and Development Nodes"
			>
				<InteractiveDistrictMap />
			</CardChartDashboard>

			{/* 4-Panel Row */}
			<div className="grid gap-6 lg:grid-cols-4">
				<CardChartDashboard
					classCard="lg:col-span-2"
					title="Ethics Score Evolution"
					description="Multi-metric Tracking"
					data={ethicsScoreTrendResponse}
				>
					<EthicsTrendChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Ethical Compliance"
					description="Model Comparison"
					data={ethicalComplianceRadarResponse}
				>
					<EthicalRadarChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Compute Map"
					description="Regional Power"
					data={globalComputeMapResponse}
				>
					<GlobalComputeMapChart />
				</CardChartDashboard>
			</div>

			{/* Energy Bubble Chart - Standalone */}
			<CardChartDashboard
				title="Energy Consumption Analysis"
				description="Data Centers, Edge Nodes, and Quantum Systems"
				data={energyConsumptionResponse}
			>
				<EnergyConsumptionChart />
			</CardChartDashboard>

			{/* Active Models Table - Full Width */}
			<CardChartDashboard
				title="Innovation Pipeline - Active Models"
				description="Performance, Reliability, and Growth Metrics"
				data={activeModelsTableResponse}
			>
				<ActiveModelsTable />
			</CardChartDashboard>
		</div>
	)
}
