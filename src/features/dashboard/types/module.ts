export interface SidebarResource {
	name: string
	id: number
	pathIcon: string
	position: number
	resource: { data: Resource[] }
}

interface Resource {
	description: string
	controller: string
	uri: string
	iconUrl: string
	position: number
	num_fragment: number
	flagNew: number
	newTitle: string
	name: string
	title: string
	permission: any[]
}
