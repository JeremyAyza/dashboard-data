'use client'

import { CardChartDashboard } from '../components/card-chart-dashboard'
import { DataTable } from '@/components/shared/data-table'
import type { ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowUpDown, MoreHorizontal, Eye, Trash2 } from 'lucide-react'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'
import { Input } from '@/components/ui/input'

// Sample data structure
interface AIModel {
	id: string
	name: string
	type: string
	provider: string
	status: 'active' | 'training' | 'deprecated' | 'maintenance'
	accuracy: number
	latency: number
	requests: number
	lastUpdated: string
}

const sampleData: AIModel[] = [
	{ id: '1', name: 'GPT-4 Turbo', type: 'LLM', provider: 'OpenAI', status: 'active', accuracy: 94.2, latency: 245, requests: 1247000, lastUpdated: '2025-11-29' },
	{ id: '2', name: 'Claude 3.5 Sonnet', type: 'LLM', provider: 'Anthropic', status: 'active', accuracy: 93.8, latency: 198, requests: 892000, lastUpdated: '2025-11-29' },
	{ id: '3', name: 'Gemini Ultra', type: 'Multimodal', provider: 'Google', status: 'active', accuracy: 95.1, latency: 312, requests: 1560000, lastUpdated: '2025-11-28' },
	{ id: '4', name: 'DALL-E 3', type: 'Vision', provider: 'OpenAI', status: 'active', accuracy: 91.5, latency: 4200, requests: 456000, lastUpdated: '2025-11-29' },
	{ id: '5', name: 'Whisper v3', type: 'Audio', provider: 'OpenAI', status: 'active', accuracy: 96.3, latency: 890, requests: 234000, lastUpdated: '2025-11-29' },
	{ id: '6', name: 'LLaMA 3', type: 'LLM', provider: 'Meta', status: 'training', accuracy: 89.7, latency: 156, requests: 567000, lastUpdated: '2025-11-27' },
	{ id: '7', name: 'Stable Diffusion XL', type: 'Vision', provider: 'Stability AI', status: 'active', accuracy: 88.4, latency: 3800, requests: 678000, lastUpdated: '2025-11-28' },
	{ id: '8', name: 'PaLM 2', type: 'LLM', provider: 'Google', status: 'deprecated', accuracy: 87.2, latency: 289, requests: 123000, lastUpdated: '2025-10-15' },
	{ id: '9', name: 'GPT-3.5', type: 'LLM', provider: 'OpenAI', status: 'active', accuracy: 85.6, latency: 134, requests: 2340000, lastUpdated: '2025-11-29' },
	{ id: '10', name: 'Midjourney v6', type: 'Vision', provider: 'Midjourney', status: 'maintenance', accuracy: 92.8, latency: 5600, requests: 890000, lastUpdated: '2025-11-25' },
]

const statusColors = {
	active: 'bg-green-500/10 text-green-500 border-green-500/30',
	training: 'bg-blue-500/10 text-blue-500 border-blue-500/30',
	deprecated: 'bg-red-500/10 text-red-500 border-red-500/30',
	maintenance: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30',
}

export function DataExplorerPage() {
	const [globalFilter, setGlobalFilter] = useState('')

	const columns: ColumnDef<AIModel>[] = [
		{
			accessorKey: 'name',
			header: ({ column }) => {
				return (
					<Button
						variant="ghost"
						size="sm"
						onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
						className="hover:bg-primary/10 -ml-4"
					>
						Model Name
						<ArrowUpDown className="ml-2 h-3 w-3" />
					</Button>
				)
			},
			cell: ({ row }) => (
				<div className="font-medium text-foreground">{row.getValue('name')}</div>
			),
		},
		{
			accessorKey: 'type',
			header: 'Type',
			cell: ({ row }) => (
				<Badge variant="outline" className="border-primary/30">
					{row.getValue('type')}
				</Badge>
			),
		},
		{
			accessorKey: 'provider',
			header: 'Provider',
		},
		{
			accessorKey: 'status',
			header: 'Status',
			cell: ({ row }) => {
				const status = row.getValue('status') as keyof typeof statusColors
				return (
					<Badge className={statusColors[status]}>
						{status.charAt(0).toUpperCase() + status.slice(1)}
					</Badge>
				)
			},
		},
		{
			accessorKey: 'accuracy',
			header: ({ column }) => {
				return (
					<Button
						variant="ghost"
						size="sm"
						onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
						className="hover:bg-primary/10 -ml-4"
					>
						Accuracy%
						<ArrowUpDown className="ml-2 h-3 w-3" />
					</Button>
				)
			},
			cell: ({ row }) => {
				const accuracy = row.getValue('accuracy') as number
				return <div className="text-right font-medium">{accuracy}%</div>
			},
		},
		{
			accessorKey: 'latency',
			header: 'Latency (ms)',
			cell: ({ row }) => {
				const latency = row.getValue('latency') as number
				return <div className="text-right">{latency}</div>
			},
		},
		{
			accessorKey: 'requests',
			header: ({ column }) => {
				return (
					<Button
						variant="ghost"
						size="sm"
						onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
						className="hover:bg-primary/10 -ml-4"
					>
						Requests
						<ArrowUpDown className="ml-2 h-3 w-3" />
					</Button>
				)
			},
			cell: ({ row }) => {
				const requests = row.getValue('requests') as number
				return <div className="text-right">{requests.toLocaleString()}</div>
			},
		},
		{
			accessorKey: 'lastUpdated',
			header: 'Last Updated',
		},
		{
			id: 'actions',
			cell: ({ row }) => {
				return (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="ghost" className="h-8 w-8 p-0 hover:bg-primary/10">
								<MoreHorizontal className="h-4 w-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="bg-card/95 backdrop-blur-xl border-primary/20">
							<DropdownMenuItem className="hover:bg-primary/10 cursor-pointer">
								<Eye className="mr-2 h-4 w-4" />
								View Details
							</DropdownMenuItem>
							<DropdownMenuItem className="hover:bg-destructive/10 text-destructive cursor-pointer">
								<Trash2 className="mr-2 h-4 w-4" />
								Remove
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				)
			},
		},
	]

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">Data Explorer</h1>
					<p className="text-muted-foreground mt-1">
						Comprehensive AI model registry with advanced filtering and sorting
					</p>
				</div>
			</div>

			{/* Stats Cards */}
			<div className="grid gap-4 md:grid-cols-4">
				<CardChartDashboard variant="glow">
					<div className="space-y-2">
						<p className="text-sm text-muted-foreground">Total Models</p>
						<p className="text-3xl font-bold">{sampleData.length}</p>
					</div>
				</CardChartDashboard>
				<CardChartDashboard variant="gradient">
					<div className="space-y-2">
						<p className="text-sm text-muted-foreground">Active</p>
						<p className="text-3xl font-bold text-green-500">
							{sampleData.filter(m => m.status === 'active').length}
						</p>
					</div>
				</CardChartDashboard>
				<CardChartDashboard>
					<div className="space-y-2">
						<p className="text-sm text-muted-foreground">Avg Accuracy</p>
						<p className="text-3xl font-bold">
							{(sampleData.reduce((acc, m) => acc + m.accuracy, 0) / sampleData.length).toFixed(1)}%
						</p>
					</div>
				</CardChartDashboard>
				<CardChartDashboard variant="minimal">
					<div className="space-y-2">
						<p className="text-sm text-muted-foreground">Total Requests</p>
						<p className="text-3xl font-bold">
							{(sampleData.reduce((acc, m) => acc + m.requests, 0) / 1000000).toFixed(1)}M
						</p>
					</div>
				</CardChartDashboard>
			</div>

			{/* Global Search */}
			<div className="flex items-center gap-4">
				<Input
					placeholder="Search models, providers, types..."
					value={globalFilter}
					onChange={(e) => setGlobalFilter(e.target.value)}
					className="max-w-md bg-card/50 border-primary/20 focus:border-primary/50"
				/>
			</div>

			{/* Main DataTable */}
			<CardChartDashboard
				title="AI Model Registry"
				description="Sortable, paginated view of all AI models in the system"
			>
				<DataTable
					columns={columns}
					data={sampleData}
					globalFilter={globalFilter}
					onGlobalFilterChange={setGlobalFilter}
				/>
			</CardChartDashboard>
		</div>
	)
}
