/**
 * Rutas a `public/`. GitHub Pages sirve el sitio bajo el subpath del repo, así que
 * toda URL absoluta tiene que arrancar con el `base` de Vite. Nunca escribir
 * "/assets/" ni "/media/" a mano en un componente.
 */
const BASE_URL = import.meta.env.BASE_URL;

export const ASSETS_DIR = `${BASE_URL}assets/`;
export const MEDIA_DIR = `${BASE_URL}media/`;

export const LOGO_SRC = `${ASSETS_DIR}logo.png`;
