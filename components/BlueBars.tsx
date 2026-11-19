/**
 * Franjas verticales con azul profundo en la base.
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
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[31%] max-w-[460px] items-end lg:flex"
    >
      <div className="h-[80%] flex-1" style={{ backgroundImage: BAR_GRADIENT }} />
      <div className="h-[90%] flex-1" style={{ backgroundImage: BAR_GRADIENT }} />
      <div className="h-full flex-1" style={{ backgroundImage: BAR_GRADIENT }} />
    </div>
  );
}
