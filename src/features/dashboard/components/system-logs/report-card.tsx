import { Button } from '@/components/ui/button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from '@/components/ui/card'
import { FileText } from 'lucide-react'
import React from 'react'

interface ReportDefinition {
	id: string
	name: string
	description: string
	icon: any // O el tipo de ícono que estés usando, como `LucideIcon`
	color: string // clase de Tailwind para el color del texto
	bgColor: string // clase de Tailwind para el fondo
	period: 'Diario' | 'Semanal' | 'Mensual' | 'Anual' | string // puedes ajustarlo
	format: 'PDF' | 'Excel' | 'CSV' | string // también ajustable según tus formatos disponibles
}

export const ReportCard = ({
	id,
	name,
	description,
	icon,
	color,
	bgColor,
	period,
	format
}: ReportDefinition) => {
	const handleGenerateReport = (typeId: string) => {
		// Aquí iría la lógica para generar el reporte
		console.log('[v0] Generating report:', typeId)
	}
	return (
		<Card
			key={id}
			className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
			onClick={() => handleGenerateReport(id)}
		>
			<CardHeader className=" ">
				<div className="flex justify-between items-center ">
					<div
						className={`w-8 h-8 rounded-lg ${bgColor} flex items-center justify-center `}
					>
						{React.createElement(icon, { className: `h-4 w-4 ${color}` })}
					</div>
					<span className="bg-sky-100 text-xs w-fit px-2 py-1 rounded-full">
						{period}
					</span>
				</div>
				<CardTitle className="text-sm ">{name}</CardTitle>
				<CardDescription className="text-xs">{description}</CardDescription>
			</CardHeader>
			<CardContent className="flex justify-between items-center">
				<div className="text-xs text-sky-300">{format}</div>
				<Button className="" size="xs">
					<FileText className="h-3 w-3 mr-1 " />
					Generar
				</Button>
			</CardContent>
		</Card>
	)
}
