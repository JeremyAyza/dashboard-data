import axios, { type AxiosError, type AxiosResponse } from "axios"
import { delay } from "./delay"

// const productionHTTP = createHttpClient(ENV.PRODUCTION_URL)

interface UploadFileResponse {
  Location: string // URL del archivo subido
}

export const uploadFile = async (fileName: string, file: File) => {
  try {
    // const base64data = await new Promise<string>((resolve, reject) => {
    // 	const reader = new FileReader()

    // 	reader.onload = () => {
    // 		resolve(reader.result as string)
    // 	}

    // 	reader.onerror = () => {
    // 		reject(new Error('Error al leer el archivo'))
    // 	}

    // 	reader.readAsDataURL(file)
    // })

    // const { data } = await productionHTTP.post('upload-files', {
    // 	name: fileName,
    // 	base64data
    // })
    console.log(fileName, file)
    await delay(200)

    return {
      Location: "https://flowbite.com/docs/images/examples/image-1@2x.jpg",
    } as UploadFileResponse
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const { response } = error as AxiosError

      const { status, data } = response as AxiosResponse

      if (status === 400) {
        throw new Error(data.message)
      }
    }
    throw new Error("No se pudo subir la imagen")
  }
}
