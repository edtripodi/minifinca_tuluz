# Landing — MiniFinca "Tu Luz"

## Identificación

- **Path:** `src/pages/Landing/Landing.tsx`
- **Ruta router:** N/A — single-view sin `react-router`. Se monta directo desde `App.tsx`
  dentro de `DefaultLayout`. La navegación interna es por anchors declarados en
  `@core/constants/sections`.
- **Módulo:** N/A — el proyecto no tiene submódulos ni microservicios consumidos.
- **Última revisión:** 2026-07-24 (migración del `index.html` monolítico a Vite + React + TS +
  Tailwind + HeroUI).

## Propósito

Landing pública única de MiniFinca "Tu Luz". Presenta la finca (hero, franja de valores, bio) y
expone una galería filtrable de 10 piezas de media —5 fotos de razas y 5 videos del parque— con
lightbox de navegación circular. Sin auth, sin API, sin router: todo el contenido es estático y
viaja en el bundle o en `public/`.

## Árbol de archivos

```
Landing/
├─ Landing.tsx          # entry; único useState de filtro + lightbox
├─ _VIEW.md
└─ components/
   ├─ Eyebrow.tsx           # pastilla de sección (hero / sobre mí / galería)
   ├─ HeroSection.tsx
   ├─ ValoresStrip.tsx
   ├─ SobreMiSection.tsx
   ├─ GaleriaSection.tsx    # tabs + grilla + Modal del lightbox
   ├─ GaleriaTabs.tsx       # HeroUI Tabs controlado
   ├─ GaleriaCard.tsx       # también exporta TONO_POR_TAG
   └─ GaleriaLightbox.tsx   # SOLO contenido: no monta Modal ni chrome
```

## Estado interno

Todo el estado vive en `Landing.tsx`, en un único `useState<GaleriaState>`.

| campo       | tipo                 | para qué                                             |
| ----------- | -------------------- | ---------------------------------------------------- |
| `filtro`    | `GaleriaFiltro`      | tab activa (`todas` / `foto` / `video`)              |
| `abiertoId` | `string \| null`     | id de la pieza abierta en el lightbox; `null` cerrado |

Derivados (no son estado): `visibles` (`useMemo` sobre `GALERIA_ITEMS` + `filtro`, en
`GaleriaSection`), `indice` (`findIndex` sobre `visibles`) y `actual` (`visibles[indice]`).

## Queries / Mutations

Ninguna. No hay backend. Los datos son el array estático `GALERIA_ITEMS` de
`@data/galeria`, tipado con `GaleriaItem` de `@core/types/Galeria`.

## Componentes hijos

| componente        | props                                                                       | notas                                                                       |
| ----------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `HeroSection`     | —                                                                           | los CTA hacen `scrollIntoView` a `SECTIONS.GALERIA` / `SECTIONS.SOBRE_MI`   |
| `ValoresStrip`    | —                                                                           | 3 `Card` de HeroUI; contenido hardcodeado en el componente                   |
| `SobreMiSection`  | —                                                                           | figure + blockquote; usa la foto de la Silkie del catálogo                   |
| `GaleriaSection`  | `filtro`, `abiertoId`, `onChangeFiltro`, `onOpenItem`, `onCloseItem`, `onMoveItem` | dueño del `<Modal>`, del `useOverlayState` y de la lista derivada     |
| `GaleriaTabs`     | `filtro`, `onChangeFiltro`, `children`                                      | `Tabs` de HeroUI controlado; la grilla va dentro del `Tabs.Panel` activo     |
| `GaleriaCard`     | `item`, `onOpen`                                                            | `Card` + un único `<button>` que cubre la superficie con el `aria-label`     |
| `GaleriaLightbox` | `item`, `index`, `total`, `onPrev`, `onNext`                                | agnóstico al contenedor: no monta `Modal`, ni header, ni botón de cierre     |

## Componentes globales usados

`@core/components/Navbar` y `@core/components/Footer` vía `@core/layouts/DefaultLayout`, montados
en `App.tsx` (no dentro de esta página). `@core/components/Reveal` para la aparición al scrollear y
`@core/components/ChipTuluz` para todos los chips.

## Decisiones de diseño

- **Estado centralizado en el entry.** Filtro y lightbox viven en `Landing.tsx`; los hijos son
  presentacionales y controlados por props.
- **`GaleriaLightbox` no monta `Modal`.** El contenedor, el `Modal.CloseTrigger` y el
  `Modal.Body` los pone `GaleriaSection`. Evita doble X y doble chrome.
- **`GaleriaLightbox` queda local a la página** y no sube a `@core/components`: tiene un solo
  consumidor.
- **`prev`/`next` navegan sobre `visibles`**, no sobre el catálogo completo, y son circulares
  (igual que la versión original). Por eso no hay botones deshabilitados en los extremos.
- **El `Modal` es controlado** con `useOverlayState({ isOpen, onOpenChange })` derivado de
  `abiertoId`. No hay un `isOpen` propio que pueda desincronizarse.
- **`Reveal` observa su propio nodo.** La versión original hacía `querySelectorAll('.reveal')`
  global y tenía que re-observar en cada cambio de filtro; acá cada instancia se auto-observa al
  montarse, y el observer se `disconnect()`ea en el cleanup.
- **Los assets se sirven desde `public/`** por URL absoluta: son pesados —5 videos— y no necesitan
  hashing del bundler. Las rutas se arman con `MEDIA_DIR` / `ASSETS_DIR` de
  `@core/constants/assets`, que prefijan el `base` de Vite — el deploy vive en el subpath
  `/minifinca_tuluz/` de GitHub Pages y una ruta escrita a mano como `/media/...` daría 404 ahí.
- **Filtro client-side autorizado:** dataset estático de 10 items en memoria, sin backend.

## Edge cases

- `Landing.tsx:26` — cambiar de tab resetea `abiertoId` a `null`. Si no, el id quedaría apuntando
  a una pieza fuera de la lista filtrada y el contador `n / total` mentiría.
- `Landing.tsx:38` — `handleMoveItem` lee `abiertoId` del propio setter (forma funcional) en vez
  del closure: dos movimientos en el mismo tick no se pisan.
- `GaleriaLightbox.tsx:31` — `video.play()` devuelve una promesa que rechaza si el browser bloquea
  el autoplay; se traga con `.catch` y el cleanup pausa el video al cambiar de pieza o cerrar.
- `GaleriaLightbox.tsx:47` — el listener de flechas del teclado se desregistra en el cleanup; sin
  eso se apila uno por cada HMR de Vite.
- `GaleriaCard.tsx:97` — el `<button>` que cubre la tarjeta es el único elemento interactivo; los
  chips e íconos son decorativos (`aria-hidden`) para no duplicar tab stops.
- `HeroSection.tsx:80` — el sello del logo sobresale del borde del collage. El `container-tuluz`
  tiene `padding-inline` de 16px en mobile y el voladizo es de 10px: si se reduce ese padding, el
  sello se recorta (el clipping ocurre en el padding box, no en el borde).

## Pendientes / TODOs

- Ninguno.
