import type { User } from '../types/user'

// Mock API service - replace with your actual API calls
class AuthService {
	async login({
		email,
		password
	}: {
		email: string
		password: string
	}): Promise<User> {
		// Mock login - accept any credentials
		return new Promise((resolve) => {
			setTimeout(() => {
				resolve({
					id: '1',
					name: 'Demo User',
					email: email,
					password: `******${password[0]}`,
					token: 'dummy-token',
					role: 'admin'
				} as any)
			}, 500)
		})
	}

	// Removed getSidebarResources as we will hardcode the sidebar
	async logout(): Promise<void> {
		// Mock logout
		return Promise.resolve()
	}
}

export const authService = new AuthService()
