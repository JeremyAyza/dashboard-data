import { Button } from '../ui/button'
import { FileJson, } from 'lucide-react'
import { useDevViewerStore } from '@/app/stores/dev-view-store'

export const DevDataOpener = ({ data, className }: any) => {
	const openViewer = useDevViewerStore.getState()?.openViewer

	return (
		<Button
			className={className}
			size={'icon'}
			onClick={() => openViewer(data)}
		>
			<FileJson size={20} />
		</Button>
	)
}
