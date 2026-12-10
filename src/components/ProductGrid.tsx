import { formatPrice } from '../data/catalog';
import { CategoryName, Product, ProductSelection } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductGridProps {
  products: Product[];
  activeCategory: CategoryName | 'Todos';
  activeBadge: string;
  searchQuery: string;
  selections: Record<string, ProductSelection>;
  onSelectSize: (productId: string, size: string) => void;
  onChangeQty: (productId: string, delta: number) => void;
  onAddToCart: (productId: string) => void;
  onBuyNow: (productId: string) => void;
  onOpenDetail: (productId: string) => void;
  onOpenAdmin: () => void;
  onResetFilters: () => void;
}

export function ProductGrid({
  products,
  activeCategory,
  activeBadge,
  searchQuery,
  selections,
  onSelectSize,
  onChangeQty,
  onAddToCart,
  onBuyNow,
  onOpenDetail,
  onOpenAdmin,
  onResetFilters,
}: ProductGridProps) {
  const filterDescription = activeBadge
    ? `Mostrando sección: ${activeBadge}`
    : activeCategory !== 'Todos'
      ? `Mostrando categoría: ${activeCategory}`
      : searchQuery
        ? `Resultados para "${searchQuery}"`
        : 'Prendas originales configurables desde el panel de administración.';

  return (
    <section id="tienda" className="max-w-7xl mx-auto px-4 lg:px-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-headline text-[26px] leading-[30px] lg:text-[36px] lg:leading-[40px] font-bold text-on-surface uppercase">
            Productos Destacados
          </h2>
          <p className="font-body text-sm text-on-surface-variant mt-1">{filterDescription}</p>
        </div>

        <div className="flex items-center gap-2">
          {(activeCategory !== 'Todos' || activeBadge || searchQuery) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 bg-surface-container-high border border-outline-variant text-on-surface px-3 py-2 rounded hover:border-on-surface transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>Limpiar filtros</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 bg-surface-container border border-outline-variant text-on-surface px-4 py-2 rounded hover:border-on-surface transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              edit
            </span>
            <span>Editar precios y tallas</span>
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-surface-container border border-outline-variant rounded-md p-8 text-center flex flex-col items-center gap-3">
          <p className="font-title text-lg font-semibold text-on-surface">
            No hay prendas en esta selección todavía
          </p>
          <p className="font-body text-sm text-on-surface-variant max-w-md">
            Puedes volver al catálogo completo o añadir nuevas prendas a esta categoría desde el
            panel de administración.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <button
              type="button"
              onClick={onResetFilters}
              className="bg-primary text-on-primary px-4 py-2 rounded font-label text-sm font-semibold hover:bg-primary-container transition-colors"
            >
              Ver todos los productos
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="bg-surface-container-high border border-outline-variant text-on-surface px-4 py-2 rounded font-label text-sm font-semibold hover:border-on-surface transition-colors"
            >
              Añadir prenda en Admin
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {products.map((product) => {
            const selection = selections[product.id] ?? {
              size: product.sizes[0] || 'Única',
              qty: 1,
            };

            return (
              <article
                key={product.id}
                className="bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-transform duration-150 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenDetail(product.id)}
                  className="relative aspect-[3/4] w-full bg-surface-container overflow-hidden text-left group block"
                  aria-label={`Ver detalles de ${product.name}`}
                >
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <span className="absolute top-3 left-3 px-2 py-1 rounded-sm bg-surface-container-high border border-brand-red text-on-surface font-label text-xs font-medium uppercase">
                    {product.badge}
                  </span>
                </button>

                <div className="p-4 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-base font-semibold text-on-surface">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(product.id)}
                        className="text-left hover:text-brand-red transition-colors"
                      >
                        {product.name}
                      </button>
                    </h3>
                  </div>

                  <p className="font-body text-sm text-on-surface-variant text-pretty flex-1">
                    {product.description}
                  </p>

                  <div className="font-mono text-sm font-semibold text-on-surface tabular-nums">
                    {formatPrice(product.price)}
                  </div>

                  {/* Selector de tallas */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1" role="group" aria-label={`Tallas para ${product.name}`}>
                    {product.sizes.map((size) => {
                      const active = selection.size === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => onSelectSize(product.id, size)}
                          aria-pressed={active}
                          className={`px-2.5 py-1 rounded-sm font-mono text-xs font-medium border transition-colors ${
                            active
                              ? 'bg-inverse-surface text-inverse-on-surface border-inverse-surface'
                              : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-on-surface'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>

                  {/* Selector de cantidad */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-label text-xs font-medium text-on-surface-variant">
                      Cantidad
                    </span>
                    <div className="inline-flex items-center border border-outline-variant rounded bg-surface-container">
                      <button
                        type="button"
                        onClick={() => onChangeQty(product.id, -1)}
                        aria-label="Reducir cantidad"
                        className="px-2.5 py-1 text-on-surface hover:bg-surface-container-high transition-colors"
                      >
                        -
                      </button>
                      <span className="px-2.5 font-mono text-xs font-medium tabular-nums min-w-[28px] text-center">
                        {selection.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeQty(product.id, 1)}
                        aria-label="Aumentar cantidad"
                        className="px-2.5 py-1 text-on-surface hover:bg-surface-container-high transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <footer className="p-4 pt-0 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => onAddToCart(product.id)}
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-surface-container-high text-on-surface border border-outline-variant py-2.5 px-4 rounded font-label text-sm font-semibold hover:border-on-surface transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      add_shopping_cart
                    </span>
                    <span>Añadir al carrito</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyNow(product.id)}
                    className="w-full bg-primary text-on-primary py-2.5 px-4 rounded font-label text-sm font-semibold uppercase hover:bg-primary-container transition-colors whitespace-nowrap"
                  >
                    Comprar ahora
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
