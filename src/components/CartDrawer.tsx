import { useEffect } from 'react';
import { formatPrice, parseNumericPrice } from '../data/catalog';
import { CartItem } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onOpenCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOpenCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const allNumeric = items.length > 0 && items.every((item) => parseNumericPrice(item.price) !== null);
  const subtotalValue = allNumeric
    ? items.reduce((sum, item) => sum + (parseNumericPrice(item.price) ?? 0) * item.qty, 0)
    : null;

  const subtotalLabel =
    items.length === 0
      ? '0,00 €'
      : subtotalValue !== null
        ? `${subtotalValue.toFixed(2).replace('.', ',')} €`
        : 'Configurable en Admin';

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compra"
      className="fixed inset-0 z-50 flex justify-end bg-surface-dim/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-container-low border-l border-outline-variant min-h-screen flex flex-col justify-between p-6">
        <div className="flex flex-col gap-4 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-outline-variant pb-4">
            <h2 className="font-headline text-2xl font-semibold text-on-surface uppercase">
              Tu Carrito NEXOR7
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="p-1.5 rounded hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {items.length === 0 ? (
              <p className="font-body text-sm text-on-surface-variant py-6 text-center">
                Tu carrito está vacío.
              </p>
            ) : (
              items.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex items-center gap-3 bg-surface-container p-2.5 rounded border border-outline-variant"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded-sm shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-title text-sm font-semibold text-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-mono text-xs text-on-surface-variant mt-0.5 tabular-nums">
                      Talla: {item.size} · Cant: {item.qty}
                    </p>
                    <p className="font-mono text-xs font-semibold text-on-surface mt-0.5 tabular-nums">
                      {formatPrice(item.price)}
                    </p>
                    <div className="mt-2 inline-flex items-center border border-outline-variant rounded bg-surface-container-low">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(index, -1)}
                        aria-label={`Reducir cantidad de ${item.name}`}
                        className="px-2 py-0.5 text-xs text-on-surface hover:bg-surface-container-high"
                      >
                        -
                      </button>
                      <span className="px-2 font-mono text-xs tabular-nums">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(index, 1)}
                        aria-label={`Aumentar cantidad de ${item.name}`}
                        className="px-2 py-0.5 text-xs text-on-surface hover:bg-surface-container-high"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(index)}
                    aria-label={`Eliminar ${item.name}`}
                    className="p-1.5 text-on-surface-variant hover:text-on-surface transition-colors shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="border-t border-outline-variant pt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-body text-sm text-on-surface-variant">Subtotal</span>
            <span className="font-mono text-sm font-semibold text-on-surface tabular-nums">
              {subtotalLabel}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onOpenCheckout}
            className="w-full bg-primary text-on-primary py-3.5 rounded font-label text-sm font-semibold uppercase hover:bg-primary-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Finalizar compra segura
          </button>
        </div>
      </div>
    </aside>
  );
}
