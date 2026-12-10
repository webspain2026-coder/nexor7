import { useEffect, useState } from 'react';
import { parseNumericPrice } from '../data/catalog';
import { CartItem, OrderRecord } from '../types/store';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onCompleteOrder: (order: OrderRecord) => void;
}

export function CheckoutModal({
  open,
  items,
  onClose,
  onCompleteOrder,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Tarjeta' | 'Bizum' | 'Transferencia'>(
    'Tarjeta'
  );
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmedOrder(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const allNumeric = items.length > 0 && items.every((item) => parseNumericPrice(item.price) !== null);
  const totalValue = allNumeric
    ? items.reduce((sum, item) => sum + (parseNumericPrice(item.price) ?? 0) * item.qty, 0)
    : null;
  const totalLabel =
    totalValue !== null ? `${totalValue.toFixed(2).replace('.', ',')} €` : 'Configurable en Admin';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order: OrderRecord = {
      orderNumber: `NX7-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('es-ES'),
      customerName: customerName.trim(),
      address: address.trim(),
      paymentMethod,
      items: [...items],
      totalLabel,
    };
    setConfirmedOrder(order);
    onCompleteOrder(order);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Finalizar Pedido"
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dim/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-2xl font-semibold text-on-surface uppercase">
            {confirmedOrder ? 'Pedido Confirmado' : 'Finalizar Pedido'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-1.5 rounded hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {confirmedOrder ? (
          <div className="flex flex-col gap-4">
            <div className="bg-surface-container border border-outline-variant rounded p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  Referencia
                </span>
                <span className="font-mono text-sm font-semibold text-on-surface tabular-nums">
                  {confirmedOrder.orderNumber}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  Destinatario
                </span>
                <span className="font-body text-sm text-on-surface">
                  {confirmedOrder.customerName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  Pago seleccionado
                </span>
                <span className="font-body text-sm text-on-surface">
                  {confirmedOrder.paymentMethod}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-outline-variant pt-2 mt-1">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  Total
                </span>
                <span className="font-mono text-sm font-semibold text-on-surface tabular-nums">
                  {confirmedOrder.totalLabel}
                </span>
              </div>
            </div>

            <p className="font-body text-sm text-on-surface-variant">
              Envío estimado 24/48h a {confirmedOrder.address}. Para seguimiento directo puedes
              escribirnos por WhatsApp indicando tu referencia.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="w-full bg-primary text-on-primary py-3 rounded font-label text-sm font-semibold uppercase hover:bg-primary-container transition-colors"
            >
              Volver a la tienda
            </button>
          </div>
        ) : (
          <>
            <p className="font-body text-sm text-on-surface-variant">
              Estructura lista para conectar con tu pasarela de pago (Stripe / Redsys / Bizum).
            </p>

            <div className="bg-surface-container border border-outline-variant rounded p-3 flex items-center justify-between">
              <span className="font-label text-xs text-on-surface-variant">
                Resumen ({items.reduce((sum, i) => sum + i.qty, 0)} prendas)
              </span>
              <span className="font-mono text-sm font-semibold text-on-surface tabular-nums">
                {totalLabel}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nombre completo"
                className="bg-surface-container border border-outline-variant rounded px-4 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Dirección de envío en España"
                className="bg-surface-container border border-outline-variant rounded px-4 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  Método de pago
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['Tarjeta', 'Bizum', 'Transferencia'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-2 rounded border font-label text-xs font-semibold transition-colors ${
                        paymentMethod === method
                          ? 'bg-inverse-surface text-inverse-on-surface border-inverse-surface'
                          : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-on-surface'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-3.5 rounded font-label text-sm font-semibold uppercase mt-1 hover:bg-primary-container transition-colors"
              >
                Confirmar pedido
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
