'use client'

import { useState } from 'react'
import { SelectAutocomplete } from '../ui/select-autocomplete'

type User = {
	id: string
	name: string
	email: string
	role: 'admin' | 'user'
}

const users: User[] = [
	{ id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
	{ id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'user' },
	{ id: '3', name: 'Charlie Lee', email: 'charlie@example.com', role: 'user' }
]

function SelectAutocompleteExample() {
	const [selectedUser, setSelectedUser] = useState<User | null>(null)

	return (
		<div className="p-6 space-y-4">
			<SelectAutocomplete
				label="Select a user"
				items={users}
				getLabel={(user) => `${user.name} (${user.email})`}
				getValue="id" // puedes usar string o función
				value={selectedUser}
				onChange={(user) => setSelectedUser(user)}
			/>

			{selectedUser && (
				<div className="mt-4 text-sm text-muted-foreground">
					Selecionado: {selectedUser.name} - {selectedUser.email} (
					{selectedUser.role})
				</div>
			)}
		</div>
	)
}

export const Example = {
	SelectAutocompleteExample
}
