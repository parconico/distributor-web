/**
 * Lectura de GPS para registrar donde se hizo una venta. Nunca rechaza: si el
 * equipo no da la ubicacion devuelve el motivo, y la venta sigue igual.
 */
export type Ubicacion =
  | { latitud: number; longitud: number; precision: number }
  | { error: "DENEGADA" | "NO_DISPONIBLE" | "TIEMPO_AGOTADO" | "NO_SOPORTADA" };

const ERRORES: Record<number, "DENEGADA" | "NO_DISPONIBLE" | "TIEMPO_AGOTADO"> = {
  1: "DENEGADA",
  2: "NO_DISPONIBLE",
  3: "TIEMPO_AGOTADO",
};

export function obtenerUbicacion(timeoutMs = 8000): Promise<Ubicacion> {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    return Promise.resolve({ error: "NO_SOPORTADA" });
  }
  return new Promise((resolve) => {
    // El timeout del navegador no corre mientras el cartel de permiso espera
    // respuesta: sin este corte propio, una venta quedaria colgada si el
    // vendedor no lo contesta.
    const corte = setTimeout(() => resolve({ error: "TIEMPO_AGOTADO" }), timeoutMs + 2000);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        clearTimeout(corte);
        resolve({
          latitud: Math.round(pos.coords.latitude * 1e6) / 1e6,
          longitud: Math.round(pos.coords.longitude * 1e6) / 1e6,
          precision: Math.round(pos.coords.accuracy),
        });
      },
      (err) => {
        clearTimeout(corte);
        resolve({ error: ERRORES[err.code] ?? "NO_DISPONIBLE" });
      },
      // Una lectura de hasta un minuto atras sirve: el vendedor sigue en el local.
      { enableHighAccuracy: true, timeout: timeoutMs, maximumAge: 60_000 },
    );
  });
}

export const MOTIVO_SIN_UBICACION: Record<string, string> = {
  DENEGADA: "Permiso de ubicación denegado",
  NO_DISPONIBLE: "Ubicación no disponible",
  TIEMPO_AGOTADO: "No se obtuvo a tiempo",
  NO_SOPORTADA: "El equipo no la soporta",
};
