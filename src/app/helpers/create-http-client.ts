import axios, {
  AxiosResponse,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { toast } from "sonner"
import { ENV } from "../config/env"

const domainsACLStorage = {
  get() {
    return null
  },
}

// Función para crear instancias de Axios con interceptores y manejo de errores
export const createHttpClient = (url: string, domainKey?: string) => {
  const httpClient = axios.create({
    baseURL: url,
    headers: {
      "Content-Type": "application/json",
    },
  })

  // Interceptor para la configuración de la base URL y autenticación
  httpClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    if (domainKey) {
      const ACL_URLS = domainsACLStorage.get()
      if (ACL_URLS?.[domainKey]) {
        config.baseURL = ACL_URLS[domainKey]
      }
    }

    const { user } = useAuthStore.getState()
    const token = user?.token ?? ""
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  // Interceptor para el manejo de errores
  httpClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (ENV.IS_DEV) {
        const messageResponse =
          (error.response?.data as AxiosResponse)?.data?.message ??
          error.message ??
          (error as AxiosError).message

        const message =
          messageResponse === "string" ? messageResponse : "Error desconcido"
        toast.error(message)
      }

      if (error.response?.status === 401) {
        console.log("CERRAR SESSION")
        // publish(AuthEvents.LOGOUT, null)
      }
      return Promise.reject(error)
    }
  )

  return httpClient
}
