"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PagerProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

/**
 * Paginas a mostrar: siempre la primera y la ultima, y alrededor de la actual
 * una vecina por lado. Los huecos se marcan con null y se dibujan como "...".
 * Ejemplo con 20 paginas en la 7: 1 ... 6 7 8 ... 20.
 */
function paginasVisibles(page: number, totalPages: number): (number | null)[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  // Cerca de los extremos se muestran cinco seguidas para que el largo no salte.
  if (page <= 4) return [1, 2, 3, 4, 5, null, totalPages];
  if (page >= totalPages - 3) {
    return [1, null, ...Array.from({ length: 5 }, (_, i) => totalPages - 4 + i)];
  }
  return [1, null, page - 1, page, page + 1, null, totalPages];
}

export function Pager({ page, totalPages, onPageChange, className }: PagerProps) {
  if (totalPages <= 1) return null;

  const ir = (p: number) => {
    if (p >= 1 && p <= totalPages && p !== page) onPageChange(p);
  };

  return (
    <nav
      aria-label="Paginación"
      className={cn("flex items-center justify-center gap-1 sm:justify-end", className)}
    >
      <Button
        variant="outline"
        size="sm"
        className="px-2 sm:px-3"
        onClick={() => ir(page - 1)}
        disabled={page <= 1}
        aria-label="Página anterior"
      >
        <ChevronLeft />
        <span className="hidden sm:inline">Anterior</span>
      </Button>

      {paginasVisibles(page, totalPages).map((p, i) =>
        p === null ? (
          <span
            key={`gap-${i}`}
            className="w-6 text-center text-sm text-muted-foreground"
            aria-hidden
          >
            …
          </span>
        ) : (
          <Button
            key={p}
            variant={p === page ? "default" : "outline"}
            size="sm"
            className="min-w-9 px-2"
            onClick={() => ir(p)}
            aria-label={`Página ${p}`}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </Button>
        ),
      )}

      <Button
        variant="outline"
        size="sm"
        className="px-2 sm:px-3"
        onClick={() => ir(page + 1)}
        disabled={page >= totalPages}
        aria-label="Página siguiente"
      >
        <span className="hidden sm:inline">Siguiente</span>
        <ChevronRight />
      </Button>
    </nav>
  );
}
