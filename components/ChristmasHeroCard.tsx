import Link from "next/link";

export function ChristmasHeroCard() {
  return (
    <Link
      href="/actividades"
      className="hero-xmas-strip"
      aria-label="Regala buceo esta Navidad: bono sin fecha, quien lo recibe elige el día"
    >
      <span className="hero-xmas-strip-pill">Bono sin fecha</span>
      <span className="hero-xmas-strip-text">
        <strong>Regala buceo esta Navidad</strong> · <em>Quien lo recibe elige el día</em>
      </span>
      <span className="hero-xmas-strip-cta" aria-hidden="true">
        Ver regalos →
      </span>
    </Link>
  );
}
