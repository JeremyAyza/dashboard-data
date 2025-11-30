import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './layouts/dashboard-layout'
import { Skeleton } from '@/components/ui/skeleton'

// Lazy load all dashboard pages
const AIActivityPage = lazy(() => import('./pages/ai-activity-page').then(module => ({ default: module.AIActivityPage })))
const EthicalMetricsPage = lazy(() => import('./pages/ethical-metrics-page').then(module => ({ default: module.EthicalMetricsPage })))
const InnovationPage = lazy(() => import('./pages/innovation-page').then(module => ({ default: module.InnovationPage })))
const GlobalFootprintPage = lazy(() => import('./pages/global-footprint-page').then(module => ({ default: module.GlobalFootprintPage })))
const SystemLogsPage = lazy(() => import('./pages/system-logs-page').then(module => ({ default: module.SystemLogsPage })))
const DataExplorerPage = lazy(() => import('./pages/data-explorer-page').then(module => ({ default: module.DataExplorerPage })))
const ChartsDocsPage = lazy(() => import('./pages/charts-docs-page').then(module => ({ default: module.ChartsDocsPage })))
const ProfilePage = lazy(() => import('./pages/profile-page').then(module => ({ default: module.ProfilePage })))

// Loading fallback component
const PageLoader = () => (
	<div className="space-y-6 p-6">
		<div className="space-y-2">
			<Skeleton className="h-8 w-64" />
			<Skeleton className="h-4 w-96" />
		</div>
		<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
			<Skeleton className="h-24 w-full" />
			<Skeleton className="h-24 w-full" />
			<Skeleton className="h-24 w-full" />
			<Skeleton className="h-24 w-full" />
		</div>
		<Skeleton className="h-96 w-full" />
	</div>
)

export const DashboardRouter = () => {
	return (
		<Routes>
			<Route element={<DashboardLayout />}>
				<Route
					index
					element={
						<Suspense fallback={<PageLoader />}>
							<AIActivityPage />
						</Suspense>
					}
				/>
				<Route
					path="/ethics"
					element={
						<Suspense fallback={<PageLoader />}>
							<EthicalMetricsPage />
						</Suspense>
					}
				/>
				<Route
					path="/innovation"
					element={
						<Suspense fallback={<PageLoader />}>
							<InnovationPage />
						</Suspense>
					}
				/>
				<Route
					path="/global-footprint"
					element={
						<Suspense fallback={<PageLoader />}>
							<GlobalFootprintPage />
						</Suspense>
					}
				/>
				<Route
					path="/logs"
					element={
						<Suspense fallback={<PageLoader />}>
							<SystemLogsPage />
						</Suspense>
					}
				/>
				<Route
					path="/data-explorer"
					element={
						<Suspense fallback={<PageLoader />}>
							<DataExplorerPage />
						</Suspense>
					}
				/>
				<Route
					path="/docs/charts"
					element={
						<Suspense fallback={<PageLoader />}>
							<ChartsDocsPage />
						</Suspense>
					}
				/>
				<Route
					path="/profile"
					element={
						<Suspense fallback={<PageLoader />}>
							<ProfilePage />
						</Suspense>
					}
				/>
			</Route>
		</Routes>
	)
}
