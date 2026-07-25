/** Tipo de pieza de la galería: una foto de raza o un clip del parque. */
export type GaleriaKind = "foto" | "video";

/** Valor de la tab de filtro. `todas` no filtra nada. */
export type GaleriaFiltro = "todas" | GaleriaKind;

export type GaleriaItem = {
  /** Identidad estable del dato. Es la `key` de la grilla y del lightbox. */
  id: string;
  kind: GaleriaKind;
  /** Ruta al archivo dentro de `public/media`. */
  src: string;
  /** Fotograma de portada. Sólo en videos. */
  poster?: string;
  /** Nombre de la raza o del clip. */
  name: string;
  /** Nombre alternativo o subtítulo. */
  alias: string;
  /** Rasgos cortos que se muestran como chips. */
  tags: string[];
  /** Descripción breve, para la tarjeta de la grilla. */
  short: string;
  /** Descripción completa, para el lightbox. */
  long: string;
};
