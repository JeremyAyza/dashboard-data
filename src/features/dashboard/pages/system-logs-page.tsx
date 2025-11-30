'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from '@/components/ui/card'
import {
	Calendar,
	Clock,
	FileDown,
	FileSpreadsheet,
	FileText,
	ShieldAlert,
	Activity,
	Zap,
	Server
} from 'lucide-react'
import { LogCard } from '../components/system-logs/log-card'
import { CardChartDashboard } from '../components/card-chart-dashboard'
import { EthicsTrendChart } from '../components/innovation/ethics-trend-chart'
import { AIActivityChart } from '../components/general-overview/ai-activity-chart'
import { CarbonEmissionsChart } from '../components/general-overview/carbon-emissions-chart'
import { IncidentLogsTable } from '../components/ethical-metrics/incident-logs-table'
import { GeographicAnalysisGrid } from '../../../components/shared/geographic-analysis-grid'
import {
	ethicsScoreTrendResponse,
	globalAIActivityResponse,
	carbonEmissionsResponse,
	incidentLogsResponse
} from '../fake-data'

const logTypes = [
	{
		id: 'security',
		name: 'Security Audit',
		description: 'Access logs and threat detection events',
		icon: ShieldAlert,
		color: 'text-red-500',
		bgColor: 'bg-red-500/10',
		period: 'Real-time',
		format: 'JSON'
	},
	{
		id: 'performance',
		name: 'Performance Metrics',
		description: 'Latency, throughput, and error rates',
		icon: Activity,
		color: 'text-blue-500',
		bgColor: 'bg-blue-500/10',
		period: 'Hourly',
		format: 'CSV'
	},
	{
		id: 'energy',
		name: 'Energy Consumption',
		description: 'Power usage per node and region',
		icon: Zap,
		color: 'text-yellow-500',
		bgColor: 'bg-yellow-500/10',
		period: 'Daily',
		format: 'PDF'
	},
	{
		id: 'system',
		name: 'System Health',
		description: 'Hardware status and maintenance logs',
		icon: Server,
		color: 'text-green-500',
		bgColor: 'bg-green-500/10',
		period: 'Weekly',
		format: 'Log'
	}
]

const recentLogs = [
	{
		id: 1,
		name: 'Security Alert: Unauthorized Access',
		type: 'Security',
		date: '2025-11-29',
		size: '45 KB',
		status: 'critical'
	},
	{
		id: 2,
		name: 'Daily Energy Report - Asia Pacific',
		type: 'Energy',
		date: '2025-11-28',
		size: '1.2 MB',
		status: 'completed'
	},
	{
		id: 3,
		name: 'Model v4.2 Performance Dump',
		type: 'Performance',
		date: '2025-11-28',
		size: '8.5 MB',
		status: 'completed'
	},
	{
		id: 4,
		name: 'Node Cluster B Maintenance',
		type: 'System',
		date: '2025-11-27',
		size: '120 KB',
		status: 'completed'
	},
	{
		id: 5,
		name: 'Weekly Bias Audit',
		type: 'Security',
		date: '2025-11-25',
		size: '2.4 MB',
		status: 'completed'
	}
]

export function SystemLogsPage() {
	const handleDownload = (logId: number, format: string) => {
		console.log('Downloading log:', logId, 'format:', format)
	}

	return (
		<div className="space-y-6">
			{/* Charts First - Different Pattern */}
			<div className="grid gap-6 lg:grid-cols-3">
				<CardChartDashboard
					title="Ethics Score Trend"
					description="Safety & Compliance"
					data={ethicsScoreTrendResponse}
				>
					<EthicsTrendChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="System Activity"
					description="Request Volume"
					data={globalAIActivityResponse}
				>
					<AIActivityChart />
				</CardChartDashboard>

				<CardChartDashboard
					title="Carbon Emissions"
					description="Environmental Impact"
					data={carbonEmissionsResponse}
				>
					<CarbonEmissionsChart />
				</CardChartDashboard>
			</div>

			{/* Log Types Grid */}
			<div>
				<h2 className="text-xl font-semibold mb-4">System Logs & Audits</h2>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					{logTypes.map((type) => (
						<LogCard key={type.id} {...type} />
					))}
				</div>
			</div>

			{/* Incident Logs Table */}
			<CardChartDashboard
				title="Recent Incidents"
				description="Critical Events and Resolutions"
				data={incidentLogsResponse}
			>
				<IncidentLogsTable />
			</CardChartDashboard>

			{/* Geographic Grid */}
			<CardChartDashboard
				title="System Health by Region"
				description="Node Status Across All Zones"
			>
				<GeographicAnalysisGrid max={15} />
			</CardChartDashboard>

			{/* Recent Logs */}
			<div>
				<div className="flex items-center justify-between mb-4">
					<h2 className="text-xl font-semibold">Recent Activity</h2>
					<Button variant="outline" size="sm">
						<Calendar className="h-4 w-4 mr-2" />
						View All
					</Button>
				</div>

				<Card>
					<CardContent className="p-0">
						<div className="divide-y">
							{recentLogs.map((log) => (
								<div
									key={log.id}
									className="p-4 hover:bg-muted/50 transition-colors"
								>
									<div className="flex items-center justify-between">
										<div className="flex items-center space-x-4 flex-1">
											<div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
												<FileText className="h-5 w-5 text-primary" />
											</div>
											<div className="flex-1 min-w-0">
												<p className="font-medium truncate">{log.name}</p>
												<div className="flex items-center space-x-3 mt-1">
													<Badge variant="secondary" className="text-xs">
														{log.type}
													</Badge>
													<span className="text-xs text-muted-foreground flex items-center">
														<Clock className="h-3 w-3 mr-1" />
														{log.date}
													</span>
													<span className="text-xs text-muted-foreground">
														{log.size}
													</span>
												</div>
											</div>
										</div>
										<div className="flex items-center space-x-2">
											<Button
												variant="ghost"
												size="sm"
												onClick={() => handleDownload(log.id, 'json')}
											>
												<FileDown className="h-4 w-4 mr-2" />
												JSON
											</Button>
											<Button
												variant="ghost"
												size="sm"
												onClick={() => handleDownload(log.id, 'csv')}
											>
												<FileSpreadsheet className="h-4 w-4 mr-2" />
												CSV
											</Button>
										</div>
									</div>
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Quick Stats */}
			<div className="grid gap-4 md:grid-cols-3">
				<Card>
					<CardHeader className="pb-3">
						<CardDescription>Total Logs Generated</CardDescription>
						<CardTitle className="text-3xl">1.2M</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-xs text-muted-foreground">+50k today</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-3">
						<CardDescription>Critical Alerts</CardDescription>
						<CardTitle className="text-3xl text-red-500">3</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-xs text-muted-foreground">
							Requires immediate attention
						</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-3">
						<CardDescription>Storage Used</CardDescription>
						<CardTitle className="text-3xl">45 TB</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-xs text-muted-foreground">
							of 100 TB allocated
						</p>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
