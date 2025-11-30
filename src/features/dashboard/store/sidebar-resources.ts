import { SIDEBAR_RESOURCES_STORE } from '@/app/constants/store-keys'
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { SidebarResource } from '../types/module'

interface SidebarResourcesState {
	sidebarResources: SidebarResource[]
	setSidebarResources: (sidebarResources: SidebarResource[]) => void
}

export const useSidebarResourcesStore = create<SidebarResourcesState>()(
	persist(
		devtools(
			(set) => ({
				sidebarResources: [],
				setSidebarResources: (sidebarResources) =>
					set(
						{ sidebarResources },
						false,
						'sidebar-resources/setSidebarResources'
					)
			}),

			{ name: 'sidebar-resources-devtools' }
		),
		{
			name: SIDEBAR_RESOURCES_STORE
		}
	)
)
