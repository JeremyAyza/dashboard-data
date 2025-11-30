import { Loader2 } from 'lucide-react'

export const Loading = () => {
	return (
		<div className="fixed z-50 bg-black/30 inset-0 grid place-content-center">
			<Loader2 className="animate-spin size-24" color="var(--primary)" />
		</div>
	)
}
