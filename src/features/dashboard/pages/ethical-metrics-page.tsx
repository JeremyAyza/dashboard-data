'use client'

import { FilterBar } from '@/features/dashboard/components/filter-bar'
import { CardChartDashboard } from '../components/card-chart-dashboard'
import { ModelUsageChart } from '../components/ethical-metrics/model-usage-chart'
import { ResourceEfficiencyChart } from '../components/ethical-metrics/resource-efficiency-chart'
import { IncidentLogsTable } from '../components/ethical-metrics/incident-logs-table'
import { StatsEthicalMetrics } from '../components/ethical-metrics/stats-ethical-metrics'
import { EthicsTrendChart } from '../components/innovation/ethics-trend-chart'
import { EthicalRadarChart } from '../components/innovation/ethical-radar-chart'
import { AIActivityChart } from '../components/general-overview/ai-activity-chart'
import { CarbonEmissionsChart } from '../components/general-overview/carbon-emissions-chart'
import { GlobalComputeMapChart } from '../components/global-footprint/global-compute-map-chart'
import { GeographicAnalysisGrid } from '../../../components/shared/geographic-analysis-grid'
import {
	incidentLogsResponse,
	modelUsageDistributionResponse,
	resourceEfficiencyResponse,
	ethicsScoreTrendResponse,
	ethicalComplianceRadarResponse,
	globalAIActivityResponse,
	carbonEmissionsResponse,
	globalComputeMapResponse
} from '../fake-data'

export function EthicalMetricsPage() {
	return (
		<div className="space-y-6">
			{/* Filters */}
			<FilterBar />

			{/* Key Metrics */}
			<StatsEthicalMetrics />

			{/* Top Row - Radar First (Different Pattern) */}
			<div className="grid gap-6 lg:grid-cols-5">
				<CardChartDashboard
					classCard="lg:col-span-3"
					title="Ethical Compliance Radar"
					description="Transparency, Privacy, Fairness, Safety"
					data={ethicalComplianceRadarResponse}
				>
					<EthicalRadarChart />
				</CardChartDashboard>

				<CardChartDashboard
					classCard="lg:col-span-2"
					title="Resource Efficiency"
					description="Real vs Target Utilization"
					data={resourceEfficiencyResponse}
				>
					<ResourceEfficiencyChart />
				</CardChartDashboard>
			</div>

			{/* 4-Column Dense Grid */}
			<div className="grid gap-6 lg:grid-cols-4">
				<CardChartDashboard
					classCard="lg:col-span-2"
					title="Ethics Score Trend"
					description="Safety, Bias, Fairness Evolution"
					data={ethicsScoreTrendResponse}
				>
					<EthicsTrendChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Model Usage"
					description="Distribution by Type"
					data={modelUsageDistributionResponse}
				>
					<ModelUsageChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="CO2 Impact"
					description="Hourly Emissions"
					data={carbonEmissionsResponse}
				>
					<CarbonEmissionsChart />
				</CardChartDashboard>
			</div>

			{/* Incident Logs Table */}
			<CardChartDashboard
				title="Safety & Bias Incident Log"
				description="Recent Events and Resolutions"
				data={incidentLogsResponse}
			>
				<IncidentLogsTable />
			</CardChartDashboard>

			{/* Mixed Bottom Section - 3 Panels */}
			<div className="grid gap-6 lg:grid-cols-3">
				<CardChartDashboard
					title="Global AI Activity"
					description="Requests vs Compute"
					data={globalAIActivityResponse}
				>
					<AIActivityChart />
				</CardChartDashboard>

				<CardChartDashboard
					classCard="lg:col-span-2"
					title="Global Compute Distribution"
					description="Power by Region"
					data={globalComputeMapResponse}
				>
					<GlobalComputeMapChart />
				</CardChartDashboard>
			</div>

			{/* Geographic Grid at Bottom */}
			<CardChartDashboard
				title="Regional Ethics Performance"
				description="Compliance Metrics by Zone"
			>
				<GeographicAnalysisGrid max={12} />
			</CardChartDashboard>
		</div>
	)
}
