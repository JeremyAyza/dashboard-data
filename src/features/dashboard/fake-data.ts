// fake-data.ts

import type { LineChartDataset } from '@/app/types/charts/line-chart'
import type { BarChartDataset } from '@/app/types/charts/bar-chart'
import type { DonutChartDataset } from '@/app/types/charts/donut-chart'
import type { TreemapDataset } from '@/app/types/charts/treemap'
import type { BubbleChartDataset } from '@/app/types/charts/bubble-chart'
import type { RadarChartDataset } from '@/app/types/charts/radar-chart'
import type { CompetitiveMatrixItem } from './types/competitive-matrix'
import type { AnalysisSkuSummaryItem } from './types/analysis-sku-summary'
import type { TopSkuSummaryItem } from './types/top-sku-summary'
import type { Stat } from './types/stasts'

// --- 1. AI Activity Overview (was Market Evolution) ---
export const globalAIActivityResponse: BarChartDataset = {
	dataKeys: [
		{
			key: 'requests',
			name: 'API Requests (M)',
			color: 'var(--chart-1)',
			stackId: 'a'
		},
		{
			key: 'compute',
			name: 'Compute Units (PetaFLOPS)',
			color: 'var(--chart-2)',
			stackId: 'a'
		},
		{
			key: 'training',
			name: 'Training Jobs',
			color: 'var(--chart-3)',
			stackId: 'a'
		}
	],
	data: [
		{ month: 'Jan', requests: 120, compute: 45, training: 10 },
		{ month: 'Feb', requests: 135, compute: 50, training: 12 },
		{ month: 'Mar', requests: 150, compute: 55, training: 15 },
		{ month: 'Apr', requests: 180, compute: 60, training: 18 },
		{ month: 'May', requests: 210, compute: 75, training: 22 },
		{ month: 'Jun', requests: 240, compute: 85, training: 25 },
		{ month: 'Jul', requests: 280, compute: 95, training: 30 },
		{ month: 'Aug', requests: 310, compute: 110, training: 35 },
		{ month: 'Sep', requests: 350, compute: 125, training: 40 },
		{ month: 'Oct', requests: 390, compute: 140, training: 45 },
		{ month: 'Nov', requests: 420, compute: 160, training: 50 },
		{ month: 'Dec', requests: 480, compute: 180, training: 60 }
	]
}

// --- 2. Energy Consumption (was Store Participation) ---
export const energyConsumptionResponse: BubbleChartDataset = {
	data: {
		clusters: [
			{ x: 25, y: 70, z: 1780 }, // High efficiency, high load
			{ x: 26, y: 69, z: 300 }, // Overlapping point
			{ x: 35, y: 55, z: 280 },
			{ x: 34, y: 56, z: 600 }, // Overlapping point
			{ x: 18, y: 65, z: 590 },
			{ x: 40, y: 48, z: 190 },
			{ x: 28, y: 75, z: 520 }
		],
		edge_nodes: [
			{ x: 55, y: 35, z: 1120 },
			{ x: 54, y: 36, z: 200 }, // Overlapping point
			{ x: 62, y: 28, z: 190 },
			{ x: 48, y: 42, z: 1150 },
			{ x: 70, y: 22, z: 175 },
			{ x: 50, y: 30, z: 1100 },
			{ x: 51, y: 29, z: 400 } // Overlapping point
		],
		quantum: [
			{ x: 78, y: 88, z: 160 }, // Experimental, high power
			{ x: 77, y: 89, z: 50 }, // Overlapping point
			{ x: 82, y: 80, z: 145 },
			{ x: 81, y: 81, z: 70 }, // Overlapping point
			{ x: 65, y: 75, z: 180 },
			{ x: 72, y: 92, z: 150 }
		]
	},
	dataKeys: [
		{ key: 'clusters', color: 'var(--chart-1)', name: 'Data Centers' },
		{ key: 'edge_nodes', color: 'var(--chart-2)', name: 'Edge Nodes' },
		{ key: 'quantum', color: 'var(--chart-3)', name: 'Quantum Units' }
	]
}

// --- 3. Carbon Emissions (was Volume Sales) ---
export const carbonEmissionsResponse: LineChartDataset = {
	data: [
		{ x: '00:00', y: 120 },
		{ x: '04:00', y: 100 },
		{ x: '08:00', y: 250 },
		{ x: '12:00', y: 400 },
		{ x: '16:00', y: 350 },
		{ x: '20:00', y: 280 },
		{ x: '23:59', y: 150 }
	],
	dataKeys: [
		{
			key: 'y',
			name: 'CO2 Emissions (Tons)',
			color: 'var(--destructive)'
		}
	]
}

// --- 4. Ethics Score Trend (was Competitor Evolution) ---
export const ethicsScoreTrendResponse: LineChartDataset = {
	data: [
		{ month: 'Jan', safety: 5, bias: 3, fairness: 0 },
		{ month: 'Feb', safety: 8, bias: 6, fairness: 10 },
		{ month: 'Mar', safety: 12, bias: 10, fairness: 15 },
		{ month: 'Apr', safety: 10, bias: 15, fairness: 20 },
		{ month: 'May', safety: 18, bias: 12, fairness: 25 },
		{ month: 'Jun', safety: 25, bias: 20, fairness: 22 },
		{ month: 'Jul', safety: 22, bias: 28, fairness: 30 },
		{ month: 'Aug', safety: 30, bias: 45, fairness: 38 },
		{ month: 'Sep', safety: 35, bias: 43, fairness: 35 },
		{ month: 'Oct', safety: 32, bias: 48, fairness: 42 },
		{ month: 'Nov', safety: 40, bias: 45, fairness: 48 },
		{ month: 'Dec', safety: 45, bias: 42, fairness: 45 }
	],
	dataKeys: [
		{ key: 'safety', name: 'Safety Score', color: 'var(--chart-3)' },
		{ key: 'bias', name: 'Bias Detected (%)', color: 'var(--destructive)' },
		{ key: 'fairness', name: 'Fairness Index', color: 'var(--chart-1)' }
	]
}

// --- 5. Model Usage Distribution (was Participation by SKU) ---
export const modelUsageDistributionResponse: BarChartDataset = {
	data: [
		{ month: 'Jan', llm: 60, vision: 25, audio: 15 },
		{ month: 'Feb', llm: 62, vision: 24, audio: 14 },
		{ month: 'Mar', llm: 65, vision: 22, audio: 13 },
		{ month: 'Apr', llm: 68, vision: 20, audio: 12 },
		{ month: 'May', llm: 70, vision: 18, audio: 12 },
		{ month: 'Jun', llm: 75, vision: 15, audio: 10 }
	],
	dataKeys: [
		{ key: 'llm', name: 'Large Language Models', color: 'var(--chart-1)' },
		{ key: 'vision', name: 'Computer Vision', color: 'var(--chart-2)' },
		{ key: 'audio', name: 'Audio Processing', color: 'var(--chart-5)' }
	]
}

// --- 6. Resource Efficiency (was Performance vs Objective) ---
export const resourceEfficiencyResponse: {
	real: DonutChartDataset
	objective: DonutChartDataset
} = {
	real: {
		data: [
			{ key: 'idle', name: 'Idle Time', value: 15, fill: 'var(--muted)' },
			{
				key: 'processing',
				name: 'Active Processing',
				value: 65,
				fill: 'var(--primary)'
			},
			{
				key: 'maintenance',
				name: 'Maintenance',
				value: 10,
				fill: 'var(--chart-2)'
			},
			{
				key: 'downtime',
				name: 'Unexpected Downtime',
				value: 10,
				fill: 'var(--destructive)'
			}
		]
	},
	objective: {
		data: [
			{
				key: 'processing',
				name: 'Target Processing',
				value: 85,
				fill: 'var(--primary)'
			},
			{
				key: 'other',
				name: 'Allowed Overhead',
				value: 15,
				fill: 'var(--muted)'
			}
		]
	}
}

// --- 7. Global Compute Map (was Participation by District) ---
export const globalComputeMapResponse: TreemapDataset = {
	treemapData: [
		{ name: 'North America', size: 4500, fill: 'var(--chart-1)' },
		{ name: 'Europe', size: 3200, fill: 'var(--chart-2)' },
		{ name: 'Asia Pacific', size: 2800, fill: 'var(--chart-3)' },
		{ name: 'South America', size: 1500, fill: 'var(--chart-4)' },
		{ name: 'Africa', size: 1200, fill: 'var(--chart-5)' },
		{ name: 'Middle East', size: 1800, fill: 'var(--chart-1)' },
		{ name: 'Antarctica', size: 200, fill: 'var(--muted)' }
	],
	zones: [
		{ name: 'Zone A (High Density)', districts: 3, participation: 45 },
		{ name: 'Zone B (Medium Density)', districts: 2, participation: 30 },
		{ name: 'Zone C (Low Density)', districts: 2, participation: 25 }
	]
}

// --- 8. Ethical Compliance Radar (was Sales Participation Stores) ---
export const ethicalComplianceRadarResponse: RadarChartDataset = {
	data: [
		{ subject: 'Transparency', modelA: 90, modelB: 70, modelC: 60 },
		{ subject: 'Privacy', modelA: 85, modelB: 80, modelC: 75 },
		{ subject: 'Fairness', modelA: 88, modelB: 65, modelC: 55 },
		{ subject: 'Accountability', modelA: 92, modelB: 75, modelC: 65 },
		{ subject: 'Safety', modelA: 95, modelB: 85, modelC: 80 },
		{ subject: 'Robustness', modelA: 80, modelB: 90, modelC: 85 }
	],
	dataKeys: [
		{ key: 'modelA', name: 'GPT-Next', color: 'var(--chart-1)' },
		{ key: 'modelB', name: 'Vision-X', color: 'var(--chart-2)' },
		{ key: 'modelC', name: 'Audio-Gen', color: 'var(--chart-3)' }
	]
}

// --- 9. Active Models Table (was Competitive Matrix) ---
export const activeModelsTableResponse: CompetitiveMatrixItem[] = [
	{
		rank: 1,
		brand: 'Omni-Mind v4',
		stores: 15000, // Active Nodes
		skus: 5, // Versions
		penetration: 92, // Reliability
		avgPrice: '12ms', // Latency
		strength: 'Reasoning',
		trend: '+15%'
	},
	{
		rank: 2,
		brand: 'Vision-Core Ultra',
		stores: 8500,
		skus: 3,
		penetration: 88,
		avgPrice: '45ms',
		strength: 'Image Gen',
		trend: '+8%'
	},
	{
		rank: 3,
		brand: 'Echo-Voice Pro',
		stores: 6200,
		skus: 2,
		penetration: 95,
		avgPrice: '8ms',
		strength: 'TTS',
		trend: '+12%'
	}
]

// --- 10. Incident Logs (was Analysis SKU Summary) ---
export const incidentLogsResponse: AnalysisSkuSummaryItem[] = [
	{
		rank: 1,
		product: 'Hallucination Event #402',
		volume: 'High', // Severity
		participation: 12, // Impact Score
		penetration: 100, // Resolved %
		trend: '-5%', // Frequency Trend
		districts: 'Global' // Region
	},
	{
		rank: 2,
		product: 'Bias Alert: Gender',
		volume: 'Medium',
		participation: 8,
		penetration: 90,
		trend: '-12%',
		districts: 'EU Region'
	},
	{
		rank: 3,
		product: 'Latency Spike',
		volume: 'Low',
		participation: 5,
		penetration: 100,
		trend: '+2%',
		districts: 'Asia Pacific'
	}
]

// --- 11. Top Performing Models (was Top SKUs) ---
export const topPerformingModelsResponse: TopSkuSummaryItem[] = [
	{
		name: 'Omni-Mind v4',
		value: 98, // Score
		percentage: 98,
		trend: 5.2
	},
	{
		name: 'Code-Wizard 2.0',
		value: 95,
		percentage: 95,
		trend: 8.5
	},
	{
		name: 'Bio-Med AI',
		value: 92,
		percentage: 92,
		trend: 12.1
	},
	{
		name: 'Finance-Bot X',
		value: 88,
		percentage: 88,
		trend: 3.4
	}
]

// --- 12. General Overview KPIs (was Stats General Overview) ---
export const generalOverviewKPIsResponse: Stat[] = [
	{
		id: 'active-nodes',
		label: 'Active Neural Nodes',
		value: '1.2M',
		change: { value: '+50k this week', type: 'positive' },
		icon: 'Cpu',
		iconColor: 'text-cyan-500'
	},
	{
		id: 'requests-sec',
		label: 'Requests / Sec',
		value: '850k',
		change: { value: '+12% vs last hour', type: 'positive' },
		icon: 'Activity',
		iconColor: 'text-green-500'
	},
	{
		id: 'avg-latency',
		label: 'Global Latency',
		value: '24ms',
		change: { value: '-2ms improvement', type: 'positive' },
		icon: 'Zap',
		iconColor: 'text-yellow-500'
	},
	{
		id: 'ethics-score',
		label: 'Global Ethics Score',
		value: '94/100',
		change: { value: 'Stable', type: 'neutral' },
		icon: 'ShieldCheck',
		iconColor: 'text-purple-500'
	}
]

// --- 13. Global Footprint KPIs (was Stats District Map) ---
export const globalFootprintKPIsResponse: Stat[] = [
	{
		id: 'regions',
		label: 'Active Regions',
		value: '24/24',
		change: { value: '100% Coverage', type: 'positive' },
		icon: 'Globe',
		iconColor: 'text-blue-500'
	},
	{
		id: 'energy',
		label: 'Energy Usage',
		value: '450 MW',
		change: { value: '+5% peak load', type: 'neutral' },
		icon: 'Zap',
		iconColor: 'text-yellow-500'
	},
	{
		id: 'co2',
		label: 'Carbon Offset',
		value: '85%',
		change: { value: '+2% vs target', type: 'positive' },
		icon: 'Leaf',
		iconColor: 'text-green-500'
	},
	{
		id: 'efficiency',
		label: 'PUE Rating',
		value: '1.12',
		change: { value: 'World Class', type: 'positive' },
		icon: 'Gauge',
		iconColor: 'text-cyan-500'
	}
]

// --- 14. Ethical Metrics KPIs (was Stats Analysis Stats) ---
export const ethicalMetricsKPIsResponse: Stat[] = [
	{
		id: 'bias-incidents',
		label: 'Bias Incidents',
		value: '3',
		change: { value: '-2 vs last week', type: 'positive' },
		icon: 'AlertTriangle',
		iconColor: 'text-orange-500'
	},
	{
		id: 'fairness-score',
		label: 'Fairness Score',
		value: '98.2%',
		change: { value: '+0.5% improvement', type: 'positive' },
		icon: 'Scale',
		iconColor: 'text-cyan-500'
	},
	{
		id: 'transparency',
		label: 'Transparency Index',
		value: 'A+',
		change: { value: 'Audited today', type: 'neutral' },
		icon: 'FileSearch',
		iconColor: 'text-blue-500'
	},
	{
		id: 'user-trust',
		label: 'User Trust Score',
		value: '4.8/5',
		change: { value: 'All time high', type: 'positive' },
		icon: 'HeartHandshake',
		iconColor: 'text-pink-500'
	}
]

// --- 15. Innovation KPIs (was Stats Competition) ---
export const innovationKPIsResponse: Stat[] = [
	{
		id: 'new-models',
		label: 'New Models Deployed',
		value: '12',
		change: { value: 'This month', type: 'neutral' },
		icon: 'Box',
		iconColor: 'text-purple-500'
	},
	{
		id: 'patents',
		label: 'Patents Filed',
		value: '45',
		change: { value: '+8 vs Q3', type: 'positive' },
		icon: 'ScrollText',
		iconColor: 'text-yellow-500'
	},
	{
		id: 'research-papers',
		label: 'Research Papers',
		value: '128',
		change: { value: 'Top tier conferences', type: 'neutral' },
		icon: 'BookOpen',
		iconColor: 'text-blue-500'
	}
]
