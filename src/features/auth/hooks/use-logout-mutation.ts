import { useMutation } from '@tanstack/react-query'
import { authService } from '../services/auth.service'
import { clearStorage } from '@/app/helpers/clear-storage'

export function useLogoutMutation() {
	return useMutation({
		mutationFn: () => {
			return authService.logout()
		},

		onMutate: () => {
			console.log('Logout mutation started')
		},

		onSuccess: () => {
			clearStorage()
		},

		onError: (error: Error) => {
			alert(`Error al cerrar sesión:${error}`)
		},

		onSettled: () => {
			location.reload()
		}
	})
}
