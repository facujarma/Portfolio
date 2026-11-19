import { site } from "@/lib/content";

/**
 * Tres franjas verticales con azul profundo en la base,
 * recortadas contra el fondo (x 825→1280, y 138→904 en el diseño de 1280px).
 *
 * Los stops están muestreados del render de Figma: su interpolación de
 * degradados no es lineal en sRGB, así que un `to bottom, transparent, #0b38a5`
 * queda más saturado en el medio de lo que se ve en el diseño.
 */
const BAR_GRADIENT =
  "linear-gradient(to bottom, #101318 0%, #0f141e 10%, #0d1423 20%, #0d162d 30%, #0d1938 40%, #0c1c45 50%, #0b2154 60%, #0c2766 70%, #0b2b79 80%, #0b3291 90%, #0b38a5 100%)";

export function BlueBars() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-0 top-[138px] z-0 hidden h-[766px] w-[455px] items-end lg:flex"
    >
      <div className="flex-1" style={{ height: 612, backgroundImage: BAR_GRADIENT }} />
      <div className="flex-1" style={{ height: 688, backgroundImage: BAR_GRADIENT }} />
      <div className="flex-1" style={{ height: 766, backgroundImage: BAR_GRADIENT }} />
    </div>
  );
}
