import { Modal, cn, useOverlayState } from "@heroui/react";
import { useMemo } from "react";

import { Reveal } from "@core/components/Reveal";
import { SECTIONS } from "@core/constants/sections";
import type { GaleriaFiltro } from "@core/types/Galeria";
import { GALERIA_ITEMS } from "@data/galeria";
import { Eyebrow } from "./Eyebrow";
import { GaleriaCard } from "./GaleriaCard";
import { GaleriaLightbox } from "./GaleriaLightbox";
import { GaleriaTabs } from "./GaleriaTabs";

type Props = {
  filtro: GaleriaFiltro;
  abiertoId: string | null;
  onChangeFiltro: (filtro: GaleriaFiltro) => void;
  onOpenItem: (id: string) => void;
  onCloseItem: () => void;
  /** Mueve el lightbox `delta` posiciones sobre la lista visible, en círculo. */
  onMoveItem: (visibleIds: ReadonlyArray<string>, delta: number) => void;
};

export const GaleriaSection = ({
  filtro,
  abiertoId,
  onChangeFiltro,
  onOpenItem,
  onCloseItem,
  onMoveItem,
}: Props) => {
  // Filtro client-side autorizado: el dataset son 10 items estáticos en memoria.
  const visibles = useMemo(
    () => (filtro === "todas" ? GALERIA_ITEMS : GALERIA_ITEMS.filter((item) => item.kind === filtro)),
    [filtro],
  );

  const indice = visibles.findIndex((item) => item.id === abiertoId);
  const actual = indice >= 0 ? visibles[indice] : null;

  const overlayState = useOverlayState({
    isOpen: actual !== null,
    onOpenChange: (isOpen) => {
      if (!isOpen) onCloseItem();
    },
  });

  const mover = (delta: number) => onMoveItem(visibles.map((item) => item.id), delta);

  return (
    <section className="py-14 md:py-23" id={SECTIONS.GALERIA}>
      <div className="container-tuluz">
        <Reveal className="mx-auto mb-10 max-w-160 text-center md:mb-13">
          <Eyebrow icon="sparkle">Galería</Eyebrow>
          <h2 className="font-display text-[clamp(2rem,1.4rem+2.6vw,3.1rem)] leading-[1.12] tracking-[-0.015em]">
            Conocé a <span className="text-grad-tuluz">las gallinas</span>
          </h2>
          <p className="mt-4 text-[1.06rem] text-tuluz-tinta-60">
            Tocá cualquier tarjeta para verla en grande y leer la descripción de su raza: cómo es su
            carácter, qué cuidados necesita y qué hace especial a cada una.
          </p>
        </Reveal>

        <GaleriaTabs filtro={filtro} onChangeFiltro={onChangeFiltro}>
          {visibles.length === 0 ? (
            <p className="py-10 text-center text-tuluz-tinta-60">
              Todavía no hay nada cargado en esta categoría.
            </p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 md:gap-6.5 xl:grid-cols-3">
              {visibles.map((item) => (
                <Reveal key={item.id} className="h-full">
                  <GaleriaCard item={item} onOpen={onOpenItem} />
                </Reveal>
              ))}
            </div>
          )}
        </GaleriaTabs>
      </div>

      <Modal state={overlayState}>
        <Modal.Backdrop variant="blur">
          <Modal.Container className="sm:w-full sm:max-w-[1020px]" placement="center" scroll="inside">
            <Modal.Dialog
              aria-label={actual ? actual.name : "Detalle"}
              className={cn(
                "max-h-[min(90vh,900px)] max-w-[980px] overflow-hidden p-0",
                "rounded-tuluz-lg shadow-tuluz-modal md:rounded-tuluz-xl",
              )}
            >
              <Modal.CloseTrigger
                aria-label="Cerrar"
                className={cn(
                  "z-40 size-10.5 rounded-full bg-tuluz-blanco/90 text-tuluz-tinta shadow-tuluz-sm",
                  "transition-[transform,background,color] duration-250 ease-tuluz-out",
                  "hover:rotate-90 hover:scale-[1.08] hover:bg-tuluz-coral-600 hover:text-tuluz-blanco",
                )}
              />
              <Modal.Body className="m-0 overflow-hidden p-0">
                {actual ? (
                  <GaleriaLightbox
                    index={indice}
                    item={actual}
                    total={visibles.length}
                    onNext={() => mover(1)}
                    onPrev={() => mover(-1)}
                  />
                ) : null}
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </section>
  );
};
