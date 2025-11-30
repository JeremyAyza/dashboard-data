import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './app/layout/protected-route'
import { LoginPage } from './features/auth/pages/login-page'
import { DashboardRouter } from './features/dashboard/dashboard-router'
import { Toaster } from './components/ui/sonner'

function Router() {
	return (
		<BrowserRouter>
			<Toaster />
			<Routes>
				{/* LOGIN */}

				<Route path="/login" element={<LoginPage />} />
				{/* PROTEGIDAS CON LOGIN */}
				<Route element={<ProtectedRoute />}>
					<Route index element={<DashboardRouter />} />
					<Route path="/dashboard/*" element={<DashboardRouter />} />

					<Route path="*" element={<div>404</div>} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}

export default Router
