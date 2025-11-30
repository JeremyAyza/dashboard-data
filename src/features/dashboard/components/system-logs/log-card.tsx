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

interface LogDefinition {
	id: string
	name: string
	description: string
	icon: any
	color: string
	bgColor: string
	period: string
	format: string
}

export const LogCard = ({
	id,
	name,
	description,
	icon,
	color,
	bgColor,
	period,
	format
}: LogDefinition) => {
	const handleViewLog = (typeId: string) => {
		console.log('Viewing log:', typeId)
	}
	return (
		<Card
			key={id}
			className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
			onClick={() => handleViewLog(id)}
		>
			<CardHeader className=" ">
				<div className="flex justify-between items-center ">
					<div
						className={`w-8 h-8 rounded-lg ${bgColor} flex items-center justify-center `}
					>
						{React.createElement(icon, { className: `h-4 w-4 ${color}` })}
					</div>
					<span className="bg-primary/10 text-xs w-fit px-2 py-1 rounded-full text-primary">
						{period}
					</span>
				</div>
				<CardTitle className="text-sm ">{name}</CardTitle>
				<CardDescription className="text-xs">{description}</CardDescription>
			</CardHeader>
			<CardContent className="flex justify-between items-center">
				<div className="text-xs text-muted-foreground">{format}</div>
				<Button className="" size="xs" variant="outline">
					<FileText className="h-3 w-3 mr-1 " />
					View
				</Button>
			</CardContent>
		</Card>
	)
}
