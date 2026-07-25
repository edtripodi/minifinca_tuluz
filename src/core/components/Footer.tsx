import { cn } from "@heroui/react";

import { Icon, type IconName } from "@core/components/Icon";
import { LOGO_SRC } from "@core/constants/assets";
import { SECTIONS } from "@core/constants/sections";
import { REDES } from "@data/redes";

type RedSocial = {
  href: string;
  icon: IconName;
  label: string;
  handle: string;
  ariaLabel: string;
  hoverClass: string;
};

const REDES_SOCIALES: ReadonlyArray<RedSocial> = [
  {
    href: REDES.instagram,
    icon: "instagram",
    label: "Instagram",
    handle: "@minifinca_tuluz",
    ariaLabel: "Instagram de Mini Finca Tu Luz (se abre en una pestaña nueva)",
    hoverClass:
      "hover:bg-[linear-gradient(120deg,var(--color-marca-ig-1),var(--color-marca-ig-2)_52%,var(--color-marca-ig-3))]",
  },
  {
    href: REDES.facebook,
    icon: "facebook",
    label: "Facebook",
    handle: "Mini Finca Tu Luz",
    ariaLabel: "Facebook de Mini Finca Tu Luz (se abre en una pestaña nueva)",
    hoverClass: "hover:bg-marca-fb",
  },
];

export const Footer = () => (
  <footer
    className={cn(
      "relative mt-8 overflow-hidden rounded-t-tuluz-xl text-tuluz-footer-fg",
      "bg-[linear-gradient(160deg,var(--color-tuluz-violeta-900)_0%,var(--color-tuluz-footer-mid)_55%,var(--color-tuluz-footer-end)_100%)]",
      // Manchas de luz sobre el degradé base.
      "before:pointer-events-none before:absolute before:inset-0 before:content-['']",
      "before:bg-[radial-gradient(520px_300px_at_12%_0%,color-mix(in_srgb,var(--color-tuluz-rosa-500)_32%,transparent),transparent_60%),radial-gradient(420px_280px_at_88%_20%,color-mix(in_srgb,var(--color-tuluz-amarillo-400)_18%,transparent),transparent_62%)]",
    )}
    id={SECTIONS.CONTACTO}
  >
    <div className="container-tuluz relative pt-16 pb-8">
      <div className="grid gap-9 xl:grid-cols-[1.2fr_1fr] xl:items-start xl:gap-11">
        <div>
          <img
            alt="Logo de Mini Finca Tu Luz"
            className="size-19 rounded-full border-[3px] border-tuluz-footer-fg/25 shadow-tuluz-md"
            height={76}
            src={LOGO_SRC}
            width={76}
          />
          <p className="mt-4.5 font-display text-3xl">Mini Finca &quot;Tu Luz&quot;</p>
          <p className="mt-2.5 max-w-[34rem] text-tuluz-footer-fg/72">
            Gallinas de razas exóticas criadas en familia. Escribime por redes: te cuento qué hay
            disponible, te mando fotos actualizadas y coordinamos una visita para que las conozcas
            antes de decidir.
          </p>
        </div>

        <div>
          <p className="mb-4 text-[0.78rem] font-bold tracking-[0.18em] text-tuluz-footer-fg/60 uppercase">
            Seguinos y Escribime
          </p>
          <div className="flex flex-wrap gap-3.5">
            {REDES_SOCIALES.map((red) => (
              <a
                key={red.label}
                aria-label={red.ariaLabel}
                className={cn(
                  "group inline-flex min-h-11 items-center gap-3 rounded-full py-3 pr-5.5 pl-3.5",
                  "border border-tuluz-footer-fg/16 bg-tuluz-footer-fg/8 font-semibold",
                  "transition-[transform,box-shadow,background,border-color] duration-300 ease-tuluz-out",
                  "hover:-translate-y-1 hover:border-tuluz-footer-fg/34 hover:shadow-tuluz-social",
                  red.hoverClass,
                )}
                href={red.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span
                  className={cn(
                    "grid size-9.5 place-items-center rounded-full bg-tuluz-footer-fg/12",
                    "transition-[background,transform] duration-300 ease-tuluz-out",
                    "group-hover:scale-[1.06] group-hover:bg-tuluz-footer-fg/22",
                  )}
                >
                  <Icon name={red.icon} size={21} />
                </span>
                <span>
                  {red.label}
                  <small className="block text-[0.72rem] font-normal text-tuluz-footer-fg/60">
                    {red.handle}
                  </small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-12 flex flex-wrap justify-center gap-2.5 border-t border-tuluz-footer-fg/14 pt-5.5 text-center text-[0.86rem] text-tuluz-footer-fg/62 md:justify-between md:text-left">
        <span>© {new Date().getFullYear()} Mini Finca &quot;Tu Luz&quot; — Todos los derechos reservados.</span>
        <span>
          Hecho con{" "}
          <span className="inline-block animate-tuluz-beat text-tuluz-coral-400">♥</span> para las
          que buscan familia.
        </span>
      </div>
    </div>
  </footer>
);
