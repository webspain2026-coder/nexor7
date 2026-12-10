import { useEffect } from 'react';
import { formatPrice } from '../data/catalog';
import { Product, ProductSelection } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  selection: ProductSelection | null;
  onClose: () => void;
  onSelectSize: (productId: string, size: string) => void;
  onChangeQty: (productId: string, delta: number) => void;
  onAddToCart: (productId: string) => void;
  onBuyNow: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  selection,
  onClose,
  onSelectSize,
  onChangeQty,
  onAddToCart,
  onBuyNow,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeSelection = selection ?? { size: product.sizes[0] || 'Única', qty: 1 };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dim/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-surface-container-low border border-outline-variant rounded-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="aspect-[3/4] md:aspect-auto bg-surface-container">
            <ResilientImage
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover max-h-[420px]"
            />
          </div>

          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-1 rounded-sm bg-primary text-on-primary font-label text-xs font-medium uppercase">
                  {product.badge}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar ficha"
                  className="p-1.5 rounded hover:bg-surface-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="font-label text-xs text-on-surface-variant">
                {product.category} · {product.collection}
              </div>

              <h2 className="font-headline text-2xl font-semibold text-on-surface uppercase">
                {product.name}
              </h2>

              <p className="font-mono text-base font-semibold text-on-surface tabular-nums">
                {formatPrice(product.price)}
              </p>

              <p className="font-body text-sm text-on-surface-variant text-pretty">
                {product.description}
              </p>

              <div className="flex flex-col gap-1.5 pt-1">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  Talla · Stock: {product.stock}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {product.sizes.map((size) => {
                    const active = activeSelection.size === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => onSelectSize(product.id, size)}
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
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  Cantidad
                </span>
                <div className="inline-flex items-center border border-outline-variant rounded bg-surface-container">
                  <button
                    type="button"
                    onClick={() => onChangeQty(product.id, -1)}
                    aria-label="Reducir cantidad"
                    className="px-2.5 py-1 text-on-surface hover:bg-surface-container-high"
                  >
                    -
                  </button>
                  <span className="px-2.5 font-mono text-xs font-medium tabular-nums">
                    {activeSelection.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeQty(product.id, 1)}
                    aria-label="Aumentar cantidad"
                    className="px-2.5 py-1 text-on-surface hover:bg-surface-container-high"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product.id);
                  onClose();
                }}
                className="w-full bg-surface-container-high border border-outline-variant text-on-surface py-2.5 rounded font-label text-sm font-semibold hover:border-on-surface transition-colors"
              >
                Añadir al carrito
              </button>
              <button
                type="button"
                onClick={() => {
                  onBuyNow(product.id);
                  onClose();
                }}
                className="w-full bg-primary text-on-primary py-2.5 rounded font-label text-sm font-semibold uppercase hover:bg-primary-container transition-colors"
              >
                Comprar ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
