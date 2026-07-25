import { Button, cn } from "@heroui/react";

import { ChipTuluz, type TonoTuluz } from "@core/components/ChipTuluz";
import { Icon } from "@core/components/Icon";
import { Reveal } from "@core/components/Reveal";
import { LOGO_SRC } from "@core/constants/assets";
import { SECTIONS } from "@core/constants/sections";
import { GALERIA_ITEMS } from "@data/galeria";
import { Eyebrow } from "./Eyebrow";

const RAZAS: ReadonlyArray<{ label: string; tono: TonoTuluz }> = [
  { label: "Silkies", tono: "rosa" },
  { label: "Nagazakis rizados", tono: "violeta" },
  { label: "Holandesas", tono: "amarillo" },
  { label: "Paduanas", tono: "coral" },
  { label: "Barbuditos de Bélgica", tono: "violeta" },
  { label: "Huevos fértiles", tono: "blanco" },
];

const [silkie, , barbuditoGallo] = GALERIA_ITEMS;

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export const HeroSection = () => (
  <section className="relative overflow-hidden pt-10 pb-16 md:pt-tuluz-nav md:pb-24" id={SECTIONS.INICIO}>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-15 right-[4%] size-80 animate-tuluz-float-slow rounded-full bg-tuluz-rosa-500/36 blur-[46px]"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-10 left-[34%] size-65 animate-tuluz-float-slow rounded-full bg-tuluz-amarillo-400/34 blur-[46px]"
    />

    <div className="container-tuluz relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-15">
      <Reveal>
        <Eyebrow icon="sparkle">Criadero familiar de razas exóticas</Eyebrow>

        <h1 className="mt-1.5 font-display text-[clamp(2.6rem,1.6rem+4.4vw,4.6rem)] leading-[1.04] tracking-[-0.02em]">
          <small className="mb-2.5 block font-sans text-[0.34em] font-bold tracking-[0.3em] text-tuluz-tinta-60 uppercase">
            Mini Finca
          </small>
          <span className="text-grad-tuluz">&quot;Tu Luz&quot;</span>
        </h1>

        <p className="mt-5.5 max-w-120 text-[1.16rem] text-tuluz-tinta-60">
          Acá no vendemos gallinas: <strong className="font-semibold text-tuluz-tinta">les buscamos familia</strong>. Cada
          una nace, crece y se cría con nombre propio, y sólo se va cuando sé que del otro lado hay
          alguien que la va a cuidar como la cuidé yo.
        </p>

        <div className="mt-8.5 flex flex-wrap gap-3.5">
          <Button
            className="btn-grad-tuluz w-full md:w-auto"
            size="lg"
            variant="primary"
            onPress={() => scrollToSection(SECTIONS.GALERIA)}
          >
            Conocé a las gallinas
            <Icon name="arrowDown" size={18} stroke />
          </Button>
          <Button
            className="w-full md:w-auto"
            size="lg"
            variant="outline"
            onPress={() => scrollToSection(SECTIONS.SOBRE_MI)}
          >
            <Icon name="heart" size={18} />
            Mi historia
          </Button>
        </div>

        <div className="mt-7.5 flex flex-wrap gap-2.5">
          {RAZAS.map((raza) => (
            <ChipTuluz key={raza.label} tono={raza.tono}>
              {raza.label}
            </ChipTuluz>
          ))}
        </div>
      </Reveal>

      <Reveal className="relative mx-auto w-full max-w-115 lg:mx-0 lg:max-w-none">
        <img
          alt="Sello de Mini Finca Tu Luz"
          className={cn(
            "absolute z-30 rounded-full border-[5px] border-tuluz-blanco object-cover shadow-tuluz-md",
            "-top-4 -left-2.5 size-18 animate-tuluz-float md:-top-6.5 md:left-[4%] md:size-24",
          )}
          height={96}
          src={LOGO_SRC}
          width={96}
        />
        <img
          alt="Gallo Barbudito de Bélgica de la finca, de frente"
          className={cn(
            "relative z-20 ml-auto aspect-[4/4.4] w-[86%] animate-tuluz-float object-cover",
            "rounded-tuluz-xl border-6 border-tuluz-blanco shadow-tuluz-lg md:border-8",
          )}
          decoding="async"
          loading="eager"
          src={barbuditoGallo.src}
        />
        <img
          alt="Gallina Silkie color perla"
          className={cn(
            // z-10: queda por detrás de la foto principal (z-20), como en el original.
            "absolute z-20 aspect-3/4 w-[44%] animate-tuluz-float object-cover [animation-delay:1.1s]",
            "-bottom-11 left-0 rounded-tuluz-lg border-[7px] border-tuluz-blanco shadow-tuluz-md",
          )}
          decoding="async"
          loading="lazy"
          src={silkie.src}
        />
      </Reveal>
    </div>
  </section>
);
