import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CompetitionAnalysisPage } from './competition-page'
import { DistrictMapPage } from './district-map-page'
import { GeneralOverviewPage } from './general-overview-page'
import { ReportsPage } from './reports-page'
import { SkuAnalysisPage } from './sku-analysis-page'

export default function DashboardPage() {
	return (
		<Tabs defaultValue="general" className="w-full">
			<TabsList className="mb-6">
				<TabsTrigger value="general">Resumen general</TabsTrigger>
				<TabsTrigger value="sku">Análisis SKU</TabsTrigger>
				<TabsTrigger value="district">Mapa de distritos</TabsTrigger>
				<TabsTrigger value="competition">Competencia</TabsTrigger>
				<TabsTrigger value="reports">Reportes</TabsTrigger>
			</TabsList>
			<TabsContent value="general" className="w-full">
				<GeneralOverviewPage />
			</TabsContent>
			<TabsContent value="sku" className="w-full">
				<SkuAnalysisPage />
			</TabsContent>
			<TabsContent value="district" className="w-full">
				<DistrictMapPage />
			</TabsContent>
			<TabsContent value="competition" className="w-full">
				<CompetitionAnalysisPage />
			</TabsContent>
			<TabsContent value="reports" className="w-full">
				<ReportsPage />
			</TabsContent>
		</Tabs>
	)
}
