import { BRAND_ASSETS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenAdmin: () => void;
}

export function HeroSection({ onOpenAdmin }: HeroSectionProps) {
  return (
    <>
      {/* Banner principal Hero */}
      <section id="inicio" className="relative overflow-hidden bg-surface-dim border-b border-outline-variant">
        <div className="max-w-7xl mx-auto relative min-h-[460px] lg:min-h-[540px] flex items-center">
          <ResilientImage
            src={BRAND_ASSETS.hero}
            alt="Colección Streetwear NEXOR7 hombre y niño"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/20" />
          <div className="relative z-10 px-4 lg:px-6 py-12 max-w-xl flex flex-col items-start gap-4">
            <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-surface-container-high border border-brand-red text-on-surface uppercase tracking-wider font-label text-xs font-medium">
              NUEVA COLECCIÓN URBANA
            </span>

            <h1 className="font-display text-[32px] leading-[36px] lg:text-[56px] lg:leading-[60px] font-bold tracking-[-0.25px] lg:tracking-[-0.5px] text-on-surface uppercase text-balance">
              NEXOR7
              <br />
              ESTILO URBANO PARA TODOS
            </h1>

            <p className="font-body text-base leading-6 text-on-surface-variant text-pretty max-w-prose">
              Ropa urbana, streetwear y moda juvenil para hombre y niño. Prendas con actitud propia,
              cortes actuales y detalles góticos exclusivos.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#tienda"
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-4 rounded hover:bg-primary-container transition-colors duration-100 uppercase tracking-wide font-label text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>COMPRAR AHORA</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center justify-center gap-2 bg-surface-container-high text-on-surface border border-outline-variant px-6 py-4 rounded hover:border-on-surface transition-colors duration-100 font-label text-sm font-semibold whitespace-nowrap shrink-0"
              >
                Configurar tienda
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Ventajas de comprar en NEXOR7 */}
      <section
        aria-label="Ventajas de comprar en NEXOR7"
        className="bg-surface-container-low border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-4">
            <span
              className="material-symbols-outlined text-[36px] text-brand-red shrink-0"
              aria-hidden="true"
            >
              local_shipping
            </span>
            <div>
              <h2 className="font-title text-base font-semibold text-on-surface">Envíos Rápidos</h2>
              <p className="font-body text-sm text-on-surface-variant">Entrega 24/48h en península</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span
              className="material-symbols-outlined text-[36px] text-brand-red shrink-0"
              aria-hidden="true"
            >
              lock
            </span>
            <div>
              <h2 className="font-title text-base font-semibold text-on-surface">Pago Seguro</h2>
              <p className="font-body text-sm text-on-surface-variant">Pasarela cifrada y protegida</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span
              className="material-symbols-outlined text-[36px] text-brand-red shrink-0"
              aria-hidden="true"
            >
              autorenew
            </span>
            <div>
              <h2 className="font-title text-base font-semibold text-on-surface">
                Devoluciones Fáciles
              </h2>
              <p className="font-body text-sm text-on-surface-variant">
                Cambios de talla sin complicaciones
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span
              className="material-symbols-outlined text-[36px] text-brand-red shrink-0"
              aria-hidden="true"
            >
              star
            </span>
            <div>
              <h2 className="font-title text-base font-semibold text-on-surface">
                Moda con Actitud
              </h2>
              <p className="font-body text-sm text-on-surface-variant">Diseño urbano hombre y niño</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
