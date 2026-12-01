import Link from "next/link";

export function ChristmasHeroCard({
  activityCount = 899,
}: {
  activityCount?: number;
}) {
  return (
    <aside className="hero-xmas-card" aria-label="Regala buceo esta Navidad">
      <div className="hero-xmas-badges">
        <span className="hero-xmas-tag">🎁 NAVIDAD Y REYES</span>
        <span className="hero-xmas-pill">Bono sin fecha</span>
      </div>

      <strong className="hero-xmas-title">
        Regala buceo esta Navidad · <em>Quien lo recibe elige el día</em>
      </strong>
      <p className="hero-xmas-desc">
        Sorprende con una experiencia inolvidable bajo el mar. Compara {activityCount} bautismos, cursos y salidas en toda España con reserva online.
      </p>

      <div className="hero-xmas-perks">
        <div className="hero-xmas-perk">
          <span aria-hidden="true">📅</span>
          <div>
            <b>Sin fecha fija</b>
            <small>Canjeable en primavera, verano o invierno</small>
          </div>
        </div>
        <div className="hero-xmas-perk">
          <span aria-hidden="true">🤿</span>
          <div>
            <b>Equipo e instructor incluidos</b>
            <small>Bautismos sin experiencia y cursos oficiales</small>
          </div>
        </div>
        <div className="hero-xmas-perk">
          <span aria-hidden="true">⚡</span>
          <div>
            <b>Bono regalo inmediato</b>
            <small>Listo en PDF para entregar en Navidad o Reyes</small>
          </div>
        </div>
      </div>

      <Link href="/actividades" className="hero-xmas-cta">
        Elegir experiencia para regalar <span>→</span>
      </Link>

      <div className="hero-xmas-quicklinks" aria-label="Accesos rápidos de regalo">
        <Link href="/actividades/#type=Bautismo">Bautismos</Link>
        <Link href="/actividades/#type=Curso">Cursos Open Water</Link>
        <Link href="/guias/regalar-bautismo-o-curso-de-buceo">Guía regalo</Link>
      </div>
    </aside>
  );
}
