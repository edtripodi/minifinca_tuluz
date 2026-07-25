import { Button, Link, buttonVariants, cn } from "@heroui/react";
import { useEffect, useState } from "react";

import { Icon } from "@core/components/Icon";
import { LOGO_SRC } from "@core/constants/assets";
import { NAV_LINKS, SECTIONS } from "@core/constants/sections";
import { REDES } from "@data/redes";

type NavbarState = {
  isMenuOpen: boolean;
  /** La barra gana borde y sombra apenas la página se despega del top. */
  isScrolled: boolean;
};

const LINK_CLASS = cn(
  "relative flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-medium",
  "text-tuluz-tinta-60 transition-colors duration-200",
  "hover:bg-tuluz-violeta-50 hover:text-tuluz-violeta-600",
  // Subrayado animado, con el mismo degradé de la marca.
  "after:absolute after:inset-x-4 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0",
  "after:rounded-sm after:content-['']",
  "after:bg-[linear-gradient(90deg,var(--color-tuluz-rosa-500),var(--color-tuluz-violeta-600))]",
  "after:transition-transform after:duration-300 after:ease-tuluz-out hover:after:scale-x-100",
);

export const Navbar = () => {
  const [state, setState] = useState<NavbarState>({ isMenuOpen: false, isScrolled: false });

  useEffect(() => {
    const handleScroll = () => {
      setState((prev) => ({ ...prev, isScrolled: window.scrollY > 12 }));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // El menú mobile no debe sobrevivir a que la pantalla crezca al ancho de `md`.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setState((prev) => ({ ...prev, isMenuOpen: false }));
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setState((prev) => ({ ...prev, isMenuOpen: false }));

  return (
    <header>
      <nav
        aria-label="Navegación principal"
        className={cn(
          "sticky top-0 z-50 h-16.5 md:h-tuluz-nav",
          "border-b backdrop-blur-lg backdrop-saturate-150",
          "transition-[background-color,border-color,box-shadow] duration-300 ease-tuluz-soft",
          state.isScrolled
            ? "border-tuluz-linea bg-tuluz-blanco/88 shadow-tuluz-sm"
            : "border-transparent bg-tuluz-blanco/72",
        )}
      >
        <div className="container-tuluz flex h-full items-center justify-between gap-4">
          <a
            aria-label="Mini Finca Tu Luz, ir al inicio"
            className="group inline-flex items-center gap-3"
            href={`#${SECTIONS.INICIO}`}
          >
            <img
              alt="Logo de Mini Finca Tu Luz"
              className={cn(
                "size-11 rounded-full object-cover transition-transform duration-500 ease-tuluz-out",
                "shadow-[0_0_0_2px_var(--color-tuluz-blanco),0_0_0_4px_var(--color-tuluz-amarillo-300)]",
                "group-hover:rotate-[-8deg] group-hover:scale-[1.08]",
              )}
              height={44}
              src={LOGO_SRC}
              width={44}
            />
            <span className="flex flex-col leading-none">
              <span className="text-[0.68rem] font-bold tracking-[0.22em] text-tuluz-tinta-60 uppercase">
                Mini Finca
              </span>
              <span className="font-display text-[1.28rem]">&quot;Tu Luz&quot;</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.id} className={LINK_CLASS} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
            <Link
              className={cn(buttonVariants({ size: "sm", variant: "primary" }), "btn-grad-tuluz ml-2")}
              href={REDES.instagram}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Icon name="instagram" size={17} className="mr-1" />
              Escribime
            </Link>
          </div>

          <Button
            aria-expanded={state.isMenuOpen}
            aria-label={state.isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden"
            isIconOnly
            size="sm"
            variant="outline"
            onPress={() => setState((prev) => ({ ...prev, isMenuOpen: !prev.isMenuOpen }))}
          >
            <Icon name={state.isMenuOpen ? "close" : "menu"} size={22} stroke />
          </Button>
        </div>
      </nav>

      {state.isMenuOpen ? (
        <div
          className={cn(
            "fixed inset-x-0 top-16.5 z-40 flex flex-col gap-1 md:hidden",
            "border-b border-tuluz-linea bg-tuluz-blanco/97 px-4 pt-3.5 pb-5.5",
            "shadow-tuluz-md backdrop-blur-lg animate-tuluz-slide-down",
          )}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              className="flex min-h-11 items-center rounded-tuluz-md px-4 font-semibold hover:bg-tuluz-violeta-50 hover:text-tuluz-violeta-600"
              href={`#${link.id}`}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
};
