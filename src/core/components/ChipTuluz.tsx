import { Chip, cn } from "@heroui/react";
import type { ReactNode } from "react";

/**
 * Tonos de la finca. Es la única definición de la paleta de chips: cualquier
 * chip de la landing sale de acá, así el rosa de un tag es el mismo rosa en
 * todas las secciones.
 */
export type TonoTuluz = "rosa" | "violeta" | "amarillo" | "coral" | "blanco";

/**
 * `violeta`, `amarillo` y `coral` existen como color de HeroUI (`accent`,
 * `warning`, `danger` — ver el remapeo en `styles/theme.css`). `rosa` y
 * `blanco` no tienen equivalente, y se resuelven con una utilidad de marca.
 */
const TONOS: Record<TonoTuluz, { color?: "accent" | "warning" | "danger"; className?: string }> = {
  rosa: { className: "chip-tuluz-rosa" },
  violeta: { color: "accent" },
  amarillo: { color: "warning" },
  coral: { color: "danger" },
  blanco: { className: "chip-tuluz-blanco" },
};

type Props = {
  children: ReactNode;
  tono?: TonoTuluz;
  className?: string;
};

export const ChipTuluz = ({ children, tono = "violeta", className }: Props) => {
  const { color, className: tonoClass } = TONOS[tono];

  return (
    <Chip
      className={cn("transition-transform duration-200 hover:-translate-y-0.5", tonoClass, className)}
      color={color}
      size="sm"
      variant="soft"
    >
      {children}
    </Chip>
  );
};
