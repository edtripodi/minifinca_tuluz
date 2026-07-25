import { cn } from "@heroui/react";

import { Reveal } from "@core/components/Reveal";
import { SECTIONS } from "@core/constants/sections";
import { GALERIA_ITEMS } from "@data/galeria";
import { Eyebrow } from "./Eyebrow";

const [silkie] = GALERIA_ITEMS;

const PARRAFOS = [
  'Soy Evangelina, y Mini Finca "Tu Luz" nació en el fondo de mi casa casi sin querer: empecé con dos Silkies, me enamoré de la raza y de a poco el parque se fue llenando de plumas de todos los colores.',
  "Con los años entendí que lo mío no era producir, sino cuidar. Cada ave que nace acá crece suelta, con sol, pasto y compañía. Las conozco por su carácter: cuál es la curiosa, cuál la tímida, cuál se sube sola a upa.",
  "Por eso, cuando alguien viene a buscar una, charlamos primero. Quiero saber a dónde va, con quién va a vivir y si tiene un lugar seguro para dormir. No es desconfianza: es cariño.",
];

export const SobreMiSection = () => (
  <section className="py-14 md:py-23" id={SECTIONS.SOBRE_MI}>
    <div className="container-tuluz grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-15">
      <Reveal className="mx-auto w-full max-w-105 lg:mx-0">
        <figure className="group relative">
          <img
            alt="Gallina Silkie color perla, una de las primeras de la finca"
            className="aspect-square w-full rounded-tuluz-xl border-8 border-tuluz-blanco object-cover shadow-tuluz-lg transition-transform duration-500 ease-tuluz-out group-hover:scale-[1.02] group-hover:-rotate-[1deg]"
            decoding="async"
            loading="lazy"
            src={silkie.src}
          />
          <figcaption
            className={cn(
              "absolute -bottom-5.5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 md:left-auto md:translate-x-0",
              "md:-right-3.5 rounded-full border border-tuluz-linea bg-tuluz-blanco px-4.5 py-3",
              "text-[0.86rem] font-semibold shadow-tuluz-md",
            )}
          >
            <span className="text-[1.15rem] leading-none text-tuluz-coral-600">♥</span>
            Criadas una por una
          </figcaption>
        </figure>
      </Reveal>

      <Reveal>
        <Eyebrow icon="heart" iconSize={14}>
          Sobre mí
        </Eyebrow>
        <h2 className="font-display text-[clamp(2rem,1.4rem+2.6vw,3.1rem)] leading-[1.12] tracking-[-0.015em]">
          Detrás de la finca hay <span className="text-grad-tuluz">una historia simple</span>
        </h2>

        {PARRAFOS.map((parrafo, index) => (
          <p
            key={parrafo}
            className={cn("text-[1.05rem] text-tuluz-tinta-60", index === 0 ? "mt-4.5" : "mt-4")}
          >
            {parrafo}
          </p>
        ))}

        <blockquote className="mt-6.5 rounded-r-tuluz-md border-l-4 border-tuluz-rosa-400 bg-[linear-gradient(100deg,var(--color-tuluz-rosa-50),transparent)] px-6 py-5 font-display text-[1.22rem] leading-[1.5]">
          &quot;No entrego animales: presento familias. Y eso, para mí, vale más que cualquier
          venta.&quot;
        </blockquote>

        <p className="mt-6 font-display text-2xl text-tuluz-violeta-600">
          <small className="block font-sans text-[0.8rem] font-bold tracking-[0.16em] text-tuluz-tinta-60 uppercase">
            Con cariño,
          </small>
          Evangelina Gómez
        </p>
      </Reveal>
    </div>
  </section>
);
