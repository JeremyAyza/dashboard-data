import { AUTH_STORE } from '@/app/constants/store-keys'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { User } from '../types/user'

interface AuthState {
	user: User | null
	isAuthenticated: boolean
	isFirstTime: boolean
	// Actions
	setUser: (user: User) => void
	setIsFirstTime: (isFirstTime: boolean) => void
}

export const useAuthStore = create<AuthState>()(
	persist(
		devtools(
			(set) => ({
				user: null,
				isAuthenticated: false,
				isFirstTime: true,

				setIsFirstTime: (isFirstTime) =>
					set({ isFirstTime }, false, 'auth/setIsFirstTime'),

				setUser: (user) =>
					set({ user, isAuthenticated: true }, false, 'auth/setUser')
			}),

			{ name: 'auth-store-devtools' }
		),
		{
			name: AUTH_STORE // clave en localStorage
		}
	)
)
