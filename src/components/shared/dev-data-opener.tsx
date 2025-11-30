import { Button } from '../ui/button'
import { Eye } from 'lucide-react'
import { useDevViewerStore } from '@/app/stores/dev-view-store'

export const DevDataOpener = ({ data, className }: any) => {
	const openViewer = useDevViewerStore.getState()?.openViewer

	return (
		<Button
			className={className}
			size={'icon'}
			onClick={() => openViewer(data)}
		>
			<Eye />
		</Button>
	)
}
