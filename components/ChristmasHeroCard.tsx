import Link from "next/link";

export function ChristmasHeroCard() {
  return (
    <aside className="hero-xmas-postal" aria-label="Regala buceo esta Navidad">
      <div className="hero-xmas-media">
        <img
          src="/images/navidad-buceo.jpg"
          width={720}
          height={405}
          alt="Buceador bajo el mar con regalo navideño junto a un árbol de coral iluminado"
          loading="eager"
          decoding="async"
        />
        <div className="hero-xmas-media-fade" aria-hidden="true" />
        <div className="hero-xmas-media-badges">
          <span className="hero-xmas-season">✦ Navidad y Reyes</span>
          <span className="hero-xmas-voucher">Bono sin fecha</span>
        </div>
      </div>

      <div className="hero-xmas-body">
        <strong className="hero-xmas-headline">
          Regala buceo esta Navidad · <em>Quien lo recibe elige el día</em>
        </strong>
        <p className="hero-xmas-copy">
          Bautismos y cursos en toda España con bono regalo inmediato en PDF.
        </p>

        <Link href="/actividades" className="hero-xmas-btn">
          Elegir regalo de buceo <span>→</span>
        </Link>

        <div className="hero-xmas-links" aria-label="Accesos rápidos de regalo navideño">
          <Link href="/actividades/#type=Bautismo">Bautismos</Link>
          <span aria-hidden="true">·</span>
          <Link href="/actividades/#type=Curso">Cursos</Link>
          <span aria-hidden="true">·</span>
          <Link href="/guias/regalar-bautismo-o-curso-de-buceo">Guía regalo</Link>
        </div>
      </div>
    </aside>
  );
}
