// pages/sonner-playground.tsx  (o en /app en Next.js con layout nueva estructura)
"use client";

import { toast } from "sonner";
import {
  InfoIcon,
} from "lucide-react";

export function ExampleSonner() {
  // para probar promesas simuladas
  const fakePromise = (shouldResolve: boolean, delay = 1500) =>
    new Promise<string>((resolve, reject) => {
      setTimeout(() => {
        if (shouldResolve) resolve("Ok!");
        else reject(new Error("Falló"));
      }, delay);
    });

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Sonner Playground</h1>
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => toast("Mensaje normal")}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Toast normal
        </button>
        <button
          onClick={() => toast.success("¡Éxito!")}
          className="px-4 py-2 bg-green-200 rounded"
        >
          Success
        </button>
        <button
          onClick={() => toast.error("Error ocurrió")}
          className="px-4 py-2 bg-red-200 rounded"
        >
          Error
        </button>
        <button
          onClick={() => toast.loading("Cargando...")}
          className="px-4 py-2 bg-blue-200 rounded"
        >
          Loading
        </button>
        <button
          onClick={() =>
            toast.promise(
              fakePromise(true),
              {
                loading: "Procesando...",
                success: "Listo 😊",
                error: "Algo salió mal 💥",
              }
            )
          }
          className="px-4 py-2 bg-yellow-200 rounded"
        >
          Promise (resolve)
        </button>
        <button
          onClick={() =>
            toast.promise(
              fakePromise(false),
              {
                loading: "Procesando...",
                success: "Listo 😊",
                error: "Algo salió mal 💥",
              }
            )
          }
          className="px-4 py-2 bg-yellow-300 rounded"
        >
          Promise (reject)
        </button>
        <button
          onClick={() =>
            toast("Con acción", {
              action: {
                label: "Deshacer",
                onClick: () => {
                  toast("Se deshizo");
                },
              },
            })
          }
          className="px-4 py-2 bg-indigo-200 rounded"
        >
          Con acción
        </button>
        <button
          onClick={() =>
            toast("Contenidos personalizados", {
              icon: <InfoIcon className="w-5 h-5 text-purple-500" />,
              description: "Este es un mensaje con descripción y un icono custom",
            })
          }
          className="px-4 py-2 bg-purple-200 rounded"
        >
          Mensaje personalizado
        </button>
        <button
          onClick={() =>
            toast("Persistente (sin duración)", { duration: 0 })
          }
          className="px-4 py-2 bg-gray-400 rounded"
        >
          Persistente
        </button>
      </div>

      
    </div>
  );
}
