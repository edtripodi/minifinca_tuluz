import { Button, Link, Separator, buttonVariants, cn } from "@heroui/react";
import { useEffect, useRef } from "react";

import { ChipTuluz } from "@core/components/ChipTuluz";
import { Icon } from "@core/components/Icon";
import type { GaleriaItem } from "@core/types/Galeria";
import { REDES } from "@data/redes";
import { TONO_POR_TAG } from "./GaleriaCard";

type Props = {
  item: GaleriaItem;
  /** Posición dentro de la lista filtrada, para el contador. */
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
};

/**
 * Contenido del lightbox. No monta `Modal` ni su chrome: el contenedor lo pone
 * `GaleriaSection`. Sin botón de cierre propio — la X vive en el Modal.
 */
export const GaleriaLightbox = ({ item, index, total, onPrev, onNext }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Intenta reproducir al abrir. Si el browser bloquea el autoplay, el visitante
  // aprieta play: la promesa rechazada no debe romper nada.
  useEffect(() => {
    const video = videoRef.current;

    if (item.kind !== "video" || !video) return;

    void video.play().catch(() => undefined);

    return () => video.pause();
  }, [item.id, item.kind]);

  // Flechas del teclado para moverse entre piezas.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onNext, onPrev]);

  return (
    <div className="grid min-h-0 overflow-hidden lg:grid-cols-[1.15fr_0.85fr]">
      <div className="grid min-h-0 place-items-center bg-tuluz-noche">
        {item.kind === "video" ? (
          <video
            key={item.id}
            ref={videoRef}
            aria-label={item.name}
            className="max-h-[46vh] w-full object-contain lg:max-h-[min(78vh,760px)]"
            controls
            playsInline
            poster={item.poster}
            preload="metadata"
            src={item.src}
          />
        ) : (
          <img
            key={item.id}
            alt={`${item.name} — ${item.short}`}
            className="max-h-[46vh] w-full object-contain lg:max-h-[min(78vh,760px)]"
            src={item.src}
          />
        )}
      </div>

      <div className="min-h-0 overflow-y-auto px-6.5 pt-8.5 pb-7.5">
        {/* El padding derecho deja libre la esquina donde vive la X del Modal. */}
        <p className="pr-13 text-[0.78rem] font-bold tracking-[0.14em] text-tuluz-violeta-600 uppercase">
          {item.alias}
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2rem)] leading-[1.14]">
          {item.name}
        </h3>
        <p className="mt-4 text-tuluz-tinta-60">{item.long}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag, tagIndex) => (
            <ChipTuluz key={tag} tono={TONO_POR_TAG[tagIndex % TONO_POR_TAG.length]}>
              {tag}
            </ChipTuluz>
          ))}
        </div>

        <Separator className="my-6.5" />

        <div className="flex items-center justify-between gap-3">
          <Button aria-label="Anterior" size="sm" variant="ghost" onPress={onPrev}>
            <Icon name="arrowLeft" size={17} stroke />
            Anterior
          </Button>
          <span className="text-[0.84rem] font-semibold text-tuluz-tinta-60">
            {index + 1} / {total}
          </span>
          <Button aria-label="Siguiente" size="sm" variant="ghost" onPress={onNext}>
            Siguiente
            <Icon name="arrowRight" size={17} stroke />
          </Button>
        </div>

        <Link
          className={cn(
            buttonVariants({ size: "md", variant: "primary" }),
            "btn-grad-tuluz mt-5 w-full",
          )}
          href={REDES.instagram}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Icon name="instagram" size={18} className="mr-1" />
          Consultar disponibilidad
        </Link>
      </div>
    </div>
  );
};
