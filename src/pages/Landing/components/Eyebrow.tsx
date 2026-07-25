import type { ReactNode } from "react";

import { Icon, type IconName } from "@core/components/Icon";

type Props = {
  icon: IconName;
  iconSize?: number;
  children: ReactNode;
};

/** Pastilla de sección: ícono + rótulo en versalitas sobre fondo violeta tenue. */
export const Eyebrow = ({ icon, iconSize = 15, children }: Props) => (
  <span className="mb-4.5 inline-flex items-center gap-2 rounded-full border border-tuluz-violeta-500/18 bg-tuluz-violeta-100 px-3.5 py-1.5 text-[0.78rem] font-bold tracking-[0.14em] text-tuluz-violeta-600 uppercase">
    <Icon name={icon} size={iconSize} />
    {children}
  </span>
);
