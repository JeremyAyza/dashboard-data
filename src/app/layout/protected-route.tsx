import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '@/features/auth/store/auth-store'

export const ProtectedRoute = ({ redirectTo = 'login' }) => {
	const { isAuthenticated } = useAuthStore()

	if (!isAuthenticated) {
		return <Navigate to={redirectTo} replace />
	}

	if (!isAuthenticated) {
		return <Navigate to={redirectTo} replace />
	}

	return <Outlet />
}
