import { Tabs, cn } from "@heroui/react";
import type { ReactNode } from "react";

import type { GaleriaFiltro } from "@core/types/Galeria";

const FILTROS: ReadonlyArray<{ id: GaleriaFiltro; title: string }> = [
  { id: "todas", title: "Todo" },
  { id: "foto", title: "Las razas" },
  { id: "video", title: "Videos" },
];

const isGaleriaFiltro = (key: unknown): key is GaleriaFiltro =>
  FILTROS.some((filtro) => filtro.id === key);

type Props = {
  filtro: GaleriaFiltro;
  onChangeFiltro: (filtro: GaleriaFiltro) => void;
  /** La grilla filtrada. Va dentro del panel del tab activo. */
  children: ReactNode;
};

export const GaleriaTabs = ({ filtro, onChangeFiltro, children }: Props) => (
  <Tabs
    aria-label="Filtrar la galería"
    selectedKey={filtro}
    onSelectionChange={(key) => {
      if (isGaleriaFiltro(key)) onChangeFiltro(key);
    }}
  >
    <Tabs.ListContainer
      className={cn(
        "mx-auto mb-6 w-auto rounded-full border border-tuluz-linea",
        "bg-tuluz-blanco/75 shadow-tuluz-xs backdrop-blur-[8px]",
      )}
    >
      <Tabs.List>
        {FILTROS.map((item) => (
          <Tabs.Tab key={item.id} className="min-h-11 px-5 font-semibold" id={item.id}>
            {/* Degradé de marca sobre la pastilla del tab activo: HeroUI sólo
                admite un color plano en `--segment`. */}
            <Tabs.Indicator className="bg-[linear-gradient(100deg,var(--color-tuluz-rosa-500),var(--color-tuluz-violeta-600))] shadow-tuluz-rosa" />
            {item.title}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs.ListContainer>

    {FILTROS.map((item) => (
      <Tabs.Panel key={item.id} className="p-0" id={item.id}>
        {children}
      </Tabs.Panel>
    ))}
  </Tabs>
);
