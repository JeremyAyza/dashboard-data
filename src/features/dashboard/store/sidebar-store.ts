import { create } from 'zustand'

type SidebarContextProps = {
	open: boolean
	setOpen: (open: boolean) => void
	openMobile: boolean
	setOpenMobile: (open: boolean) => void
	isMobile: boolean
	toggleSidebar: () => void
}

export const useSidebarStore = create<SidebarContextProps>((set, get) => ({
	open: true,
	openMobile: false,
	isMobile: false,

	setOpen: (open: boolean) => {
		set({
			open
		})
	},

	setOpenMobile: (open: boolean) => {
		set({ openMobile: open })
	},

	toggleSidebar: () => {
		const currentOpen = get().open
		set({
			open: !currentOpen
		})
	}
}))
