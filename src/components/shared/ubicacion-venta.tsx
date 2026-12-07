import { MapPin } from "lucide-react";
import { MOTIVO_SIN_UBICACION } from "@/lib/ubicacion";

interface Props {
  latitud?: number | string | null;
  longitud?: number | string | null;
  precision?: number | null;
  fecha?: string | null;
  error?: string | null;
}

/** Donde estaba el celular cuando se registro la venta, con enlace a Google Maps. */
export function UbicacionVenta({ latitud, longitud, precision, fecha, error }: Props) {
  const hora = fecha
    ? new Date(fecha).toLocaleString("es-AR", { dateStyle: "short", timeStyle: "short" })
    : null;

  let contenido: React.ReactNode;
  if (latitud != null && longitud != null) {
    const url = `https://www.google.com/maps?q=${Number(latitud)},${Number(longitud)}`;
    contenido = (
      <>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
        >
          <MapPin className="h-4 w-4" />
          Ver en el mapa
        </a>
        <span className="block text-xs text-muted-foreground">
          {precision != null && `±${precision} m`}
          {precision != null && hora && " · "}
          {hora}
        </span>
      </>
    );
  } else {
    contenido = (
      <p className="font-medium text-muted-foreground">
        {error ? MOTIVO_SIN_UBICACION[error] ?? "Sin ubicación" : "Sin ubicación"}
      </p>
    );
  }

  return (
    <div>
      <p className="text-sm text-muted-foreground">Ubicación</p>
      {contenido}
    </div>
  );
}
