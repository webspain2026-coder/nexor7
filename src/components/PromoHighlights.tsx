interface PromoHighlightsProps {
  onSelectBadge: (badge: 'Novedad' | 'Oferta') => void;
}

export function PromoHighlights({ onSelectBadge }: PromoHighlightsProps) {
  return (
    <section
      id="novedades"
      className="bg-surface-container-low border-y border-outline-variant py-12"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <article className="bg-surface-container border border-outline-variant rounded-md p-8 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="inline-flex self-start px-2.5 py-1 rounded-sm bg-surface-container-high border border-brand-red text-on-surface font-label text-xs font-medium uppercase">
              NOVEDADES
            </span>
            <h2 className="font-headline text-[26px] leading-[30px] lg:text-[36px] lg:leading-[40px] font-bold text-on-surface uppercase">
              Últimos Drops Streetwear
            </h2>
            <p className="font-body text-sm leading-5 text-on-surface-variant text-pretty">
              Nuevas sudaderas con ribete contraste, chándals completos y camisetas oversize con
              tipografía gótica NEXOR7.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#tienda"
              onClick={() => onSelectBadge('Novedad')}
              className="inline-flex items-center gap-1.5 bg-primary text-on-primary px-6 py-2.5 rounded font-label text-sm font-semibold hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              <span>Ver novedades</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </article>

        <article
          id="ofertas"
          className="bg-surface-container border border-outline-variant rounded-md p-8 flex flex-col justify-between gap-4"
        >
          <div className="flex flex-col gap-2">
            <span className="inline-flex self-start px-2.5 py-1 rounded-sm bg-surface-container-high border border-brand-red text-on-surface font-label text-xs font-medium uppercase">
              OFERTAS
            </span>
            <h2 className="font-headline text-[26px] leading-[30px] lg:text-[36px] lg:leading-[40px] font-bold text-on-surface uppercase">
              Packs y Promociones Activas
            </h2>
            <p className="font-body text-sm leading-5 text-on-surface-variant text-pretty">
              Configura descuentos por temporada o packs de camiseta más bandolera directamente
              desde tu panel de gestión.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#tienda"
              onClick={() => onSelectBadge('Oferta')}
              className="inline-flex items-center gap-1.5 bg-surface-container-high border border-outline-variant text-on-surface px-6 py-2.5 rounded font-label text-sm font-semibold hover:border-on-surface transition-colors whitespace-nowrap"
            >
              <span>Ver ofertas</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                local_offer
              </span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
