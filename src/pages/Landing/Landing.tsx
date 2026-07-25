import { useCallback, useState } from "react";

import type { GaleriaFiltro } from "@core/types/Galeria";
import { GaleriaSection } from "./components/GaleriaSection";
import { HeroSection } from "./components/HeroSection";
import { SobreMiSection } from "./components/SobreMiSection";
import { ValoresStrip } from "./components/ValoresStrip";

type GaleriaState = {
  filtro: GaleriaFiltro;
  /** Id de la pieza abierta en el lightbox. `null` = cerrado. */
  abiertoId: string | null;
};

/**
 * Entry de la landing. Concentra el estado de filtro y de modal; las secciones
 * son presentacionales y controladas por props.
 */
export const Landing = () => {
  const [galeria, setGaleria] = useState<GaleriaState>({ filtro: "todas", abiertoId: null });

  // Cambiar de tab cierra el lightbox: el item abierto puede no estar en la
  // lista nueva, y dejar el id apuntando afuera confunde al contador.
  const handleChangeFiltro = useCallback((filtro: GaleriaFiltro) => {
    setGaleria({ filtro, abiertoId: null });
  }, []);

  const handleOpenItem = useCallback((id: string) => {
    setGaleria((prev) => ({ ...prev, abiertoId: id }));
  }, []);

  const handleCloseItem = useCallback(() => {
    setGaleria((prev) => ({ ...prev, abiertoId: null }));
  }, []);

  // Lee el id actual del propio setter: sacarlo del closure evita el clásico
  // "last write wins" si llegan dos movimientos en el mismo tick.
  const handleMoveItem = useCallback((visibleIds: ReadonlyArray<string>, delta: number) => {
    setGaleria((prev) => {
      if (prev.abiertoId === null || visibleIds.length === 0) return prev;

      const index = visibleIds.indexOf(prev.abiertoId);

      if (index < 0) return prev;

      const next = (index + delta + visibleIds.length) % visibleIds.length;

      return { ...prev, abiertoId: visibleIds[next] };
    });
  }, []);

  return (
    <>
      <HeroSection />
      <ValoresStrip />
      <SobreMiSection />
      <GaleriaSection
        abiertoId={galeria.abiertoId}
        filtro={galeria.filtro}
        onChangeFiltro={handleChangeFiltro}
        onCloseItem={handleCloseItem}
        onMoveItem={handleMoveItem}
        onOpenItem={handleOpenItem}
      />
    </>
  );
};
