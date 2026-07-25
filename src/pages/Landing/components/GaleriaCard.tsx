import { Card, cn } from "@heroui/react";

import { ChipTuluz, type TonoTuluz } from "@core/components/ChipTuluz";
import { Icon } from "@core/components/Icon";
import type { GaleriaItem } from "@core/types/Galeria";

/** Rosa, violeta y amarillo, en ese orden, igual que en el lightbox. */
export const TONO_POR_TAG: ReadonlyArray<TonoTuluz> = ["rosa", "violeta", "amarillo"];

type Props = {
  item: GaleriaItem;
  onOpen: (id: string) => void;
};

export const GaleriaCard = ({ item, onOpen }: Props) => {
  const esVideo = item.kind === "video";
  const portada = esVideo ? item.poster : item.src;

  return (
    <Card
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-tuluz-lg p-0",
        "border border-tuluz-linea bg-tuluz-blanco/82 backdrop-blur-[10px] shadow-tuluz-sm",
        "transition-[transform,box-shadow,border-color] duration-400 ease-tuluz-out",
        "hover:-translate-y-2.5 hover:border-tuluz-rosa-200 hover:shadow-tuluz-lg",
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-tuluz-violeta-100">
        {portada ? (
          <img
            alt={esVideo ? `Portada del video: ${item.name}` : `${item.name} — ${item.short}`}
            className="size-full object-cover transition-[transform,filter] duration-700 ease-tuluz-out group-hover:scale-[1.09] group-hover:saturate-[1.12]"
            decoding="async"
            loading="lazy"
            src={portada}
          />
        ) : null}

        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-tuluz-tinta)_55%,transparent)_0%,color-mix(in_srgb,var(--color-tuluz-tinta)_8%,transparent)_42%,transparent_70%)] opacity-85 transition-opacity duration-400 group-hover:opacity-100"
        />

        <span className="absolute top-3 left-3 z-20">
          <ChipTuluz tono={esVideo ? "coral" : "blanco"}>{esVideo ? "Video" : "Raza"}</ChipTuluz>
        </span>

        {esVideo ? (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
            <span
              className={cn(
                "grid size-15.5 place-items-center rounded-full bg-tuluz-blanco/90 text-tuluz-coral-600 shadow-tuluz-md",
                "transition-[transform,background,color] duration-400 ease-tuluz-out",
                "group-hover:scale-[1.14] group-hover:bg-tuluz-coral-600 group-hover:text-tuluz-blanco",
              )}
            >
              <Icon name="play" size={24} />
            </span>
          </span>
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              "absolute right-3 bottom-3 z-20 grid size-10.5 translate-y-2.5 scale-90 place-items-center",
              "rounded-full bg-tuluz-blanco/92 text-tuluz-violeta-600 opacity-0 shadow-tuluz-sm",
              "transition-[opacity,transform] duration-350 ease-tuluz-out",
              "group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100",
            )}
          >
            <Icon name="zoom" size={19} stroke />
          </span>
        )}
      </div>

      <Card.Content className="px-5.5 pt-5 pb-2">
        <h3 className="font-display text-[1.34rem] leading-tight">{item.name}</h3>
        <p className="mt-1 text-[0.78rem] font-bold tracking-[0.12em] text-tuluz-violeta-600 uppercase">
          {item.alias}
        </p>
        <p className="mt-2.5 text-[0.94rem] text-tuluz-tinta-60">{item.short}</p>
      </Card.Content>

      <Card.Footer className="mt-auto flex flex-wrap gap-1.5 px-5.5 pt-3 pb-5.5">
        {item.tags.map((tag, index) => (
          <ChipTuluz key={tag} tono={TONO_POR_TAG[index % TONO_POR_TAG.length]}>
            {tag}
          </ChipTuluz>
        ))}
      </Card.Footer>

      {/* Un único control interactivo por tarjeta: cubre toda la superficie y
          lleva el aria-label con la acción, no con el ícono. */}
      <button
        aria-label={`Ver ${item.name} en grande`}
        className="absolute inset-0 z-30 cursor-pointer rounded-[inherit] focus:outline-none focus-visible:ring-4 focus-visible:ring-tuluz-violeta-500 focus-visible:ring-offset-2"
        type="button"
        onClick={() => onOpen(item.id)}
      />
    </Card>
  );
};
