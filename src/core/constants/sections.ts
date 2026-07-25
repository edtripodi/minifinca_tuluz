/** Anchors de la landing. Nunca escribir el `#seccion` a mano en un componente. */
export const SECTIONS = {
  INICIO: "inicio",
  SOBRE_MI: "sobre-mi",
  GALERIA: "galeria",
  CONTACTO: "contacto",
} as const;

export type SectionId = (typeof SECTIONS)[keyof typeof SECTIONS];

export const NAV_LINKS: ReadonlyArray<{ id: SectionId; label: string }> = [
  { id: SECTIONS.INICIO, label: "Inicio" },
  { id: SECTIONS.SOBRE_MI, label: "Sobre mí" },
  { id: SECTIONS.GALERIA, label: "Galería" },
  { id: SECTIONS.CONTACTO, label: "Contacto" },
];
