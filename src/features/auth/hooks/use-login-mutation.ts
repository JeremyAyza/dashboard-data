import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { authService } from "../services/auth.service"
import { useAuthStore } from "../store/auth-store"
import { toast } from "sonner"


interface LoginCredentials {
  email: string
  password: string
}

export function useLoginMutation() {
  const { setUser } = useAuthStore()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      authService.login(credentials),

    onMutate: () => {},

    onSuccess: async (user, credentials) => {
      const completeUSer = { ...user, email: credentials.email }
      let route = "/dashboard"
      setUser(completeUSer)
      navigate(route, { replace: true })
    },

    onError: () => {
      toast.error(`Error al iniciar sesión`)
    },
  })
}
