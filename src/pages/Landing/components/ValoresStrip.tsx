import { Card, cn } from "@heroui/react";

import { Icon, type IconName } from "@core/components/Icon";
import { Reveal } from "@core/components/Reveal";

type Valor = {
  icon: IconName;
  /** El corazón va relleno; los otros dos, con trazo. */
  isStroke: boolean;
  title: string;
  text: string;
};

const VALORES: ReadonlyArray<Valor> = [
  {
    icon: "heart",
    isStroke: false,
    title: "Criadas con amor",
    text: "Salen sueltas todos los días, tienen nombre y las conozco de memoria. El vínculo no es un extra: es el punto de partida.",
  },
  {
    icon: "leaf",
    isStroke: true,
    title: "Razas poco comunes",
    text: "Silkies, Nagazakis rizados, Holandesas, Paduanas y Barbuditos de Bélgica. Aves de porte chico, mansas y perfectas para patios y jardines.",
  },
  {
    icon: "shield",
    isStroke: true,
    title: "Te acompaño después",
    text: "Se van sanas, desparasitadas y con instrucciones. Y si después surge una duda, escribime: la puerta queda abierta.",
  },
];

export const ValoresStrip = () => (
  <section className="pb-14 md:pb-23">
    <div className="container-tuluz grid gap-5.5 md:grid-cols-3">
      {VALORES.map((valor) => (
        <Reveal key={valor.title} className="h-full">
          <Card
            className={cn(
              "group h-full border border-tuluz-linea bg-tuluz-blanco/82 px-6.5 py-7.5 backdrop-blur-[10px]",
              "rounded-tuluz-lg shadow-tuluz-sm transition-[transform,box-shadow,border-color] duration-400 ease-tuluz-out",
              "hover:-translate-y-2.5 hover:border-tuluz-rosa-200 hover:shadow-tuluz-lg",
            )}
          >
            <div
              className={cn(
                "mb-4 grid size-13.5 place-items-center rounded-tuluz-md text-tuluz-violeta-600",
                "bg-[linear-gradient(140deg,var(--color-tuluz-rosa-100),var(--color-tuluz-violeta-100))]",
                "transition-[transform,background,color] duration-400 ease-tuluz-out",
                "group-hover:rotate-[-8deg] group-hover:scale-[1.1] group-hover:text-tuluz-blanco",
                "group-hover:bg-[linear-gradient(140deg,var(--color-tuluz-rosa-500),var(--color-tuluz-violeta-600))]",
              )}
            >
              <Icon name={valor.icon} size={26} stroke={valor.isStroke} />
            </div>
            <h3 className="mb-2 font-display text-[1.32rem] leading-tight">{valor.title}</h3>
            <p className="text-[0.97rem] text-tuluz-tinta-60">{valor.text}</p>
          </Card>
        </Reveal>
      ))}
    </div>
  </section>
);
