// src/components/shared/DevDataViewer.tsx

import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useDevViewerStore } from '@/app/stores/dev-view-store'
import { CopyIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { JsonView, defaultStyles } from 'react-json-view-lite'
import 'react-json-view-lite/dist/index.css'
import { cn } from '@/app/lib/utils'

export function DevDataViewer() {
	const { data, isOpen, closeViewer } = useDevViewerStore(
		useShallow((s) => ({
			data: s.data,
			isOpen: s.isOpen,
			closeViewer: s.closeViewer
		}))
	)

	const [view, setView] = useState<'json' | 'tree'>('tree')

	useEffect(() => {
		setView('tree')
	}, [isOpen])

	const copyToClipboard = () => {
		if (data) {
			navigator.clipboard.writeText(JSON.stringify(data, null, 2))
		}
	}

	return (
		<Sheet open={isOpen} onOpenChange={closeViewer}>
			<SheetContent
				side="right"
				className="w-[90vw] sm:w-[600px] p-0 flex flex-col "
			>
				<SheetHeader className="p-4 border-b">
					<SheetTitle className="flex gap-2 flex-col">
						<h2>Dev Data Viewer</h2>
						<div className="space-x-2">
							<Button
								variant={view === 'tree' ? 'default' : 'outline'}
								size="xs"
								onClick={() => setView('tree')}
							>
								Tree
							</Button>
							<Button
								variant={view === 'json' ? 'default' : 'outline'}
								size="xs"
								onClick={() => setView('json')}
							>
								JSON
							</Button>
							<Button size="xs" variant="outline" onClick={copyToClipboard}>
								<CopyIcon className="w-4 h-4 mr-1" />
								Copiar
							</Button>
						</div>
					</SheetTitle>
				</SheetHeader>

				<ScrollArea className="flex-1 p-4">
					<div
						className={cn(
							'min-h-[300px] max-h-[calc(100vh-120px)] overflow-auto rounded-md border bg-muted p-4 text-sm font-mono text-muted-foreground',
							'scrollbar-thin scrollbar-thumb-muted-foreground/30'
						)}
					>
						{data ? (
							view === 'tree' ? (
								<JsonView
									data={data}
									shouldExpandNode={() => false} // Todos colapsados por defecto
									style={defaultStyles}
								/>
							) : (
								<pre>{JSON.stringify(data, null, 2)}</pre>
							)
						) : (
							<p>No hay datos</p>
						)}
					</div>
				</ScrollArea>
			</SheetContent>
		</Sheet>
	)
}
