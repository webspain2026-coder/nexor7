import { useEffect, useState } from 'react';
import { OrderRecord, UserAccount } from '../types/store';

interface AuthModalProps {
  open: boolean;
  currentUser: UserAccount | null;
  orders: OrderRecord[];
  onClose: () => void;
  onLogin: (user: UserAccount) => void;
  onLogout: () => void;
}

export function AuthModal({
  open,
  currentUser,
  orders,
  onClose,
  onLogin,
  onLogout,
}: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = name.trim() || email.split('@')[0] || 'Cliente NEXOR7';
    onLogin({ name: displayName, email: email.trim() });
    setPassword('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Acceso Clientes NEXOR7"
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dim/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-2xl font-semibold text-on-surface uppercase">
            {currentUser ? 'Mi Cuenta NEXOR7' : 'Acceso Clientes NEXOR7'}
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

        {currentUser ? (
          <div className="flex flex-col gap-4">
            <div className="bg-surface-container border border-outline-variant rounded p-4">
              <p className="font-title text-base font-semibold text-on-surface">
                {currentUser.name}
              </p>
              <p className="font-body text-sm text-on-surface-variant">{currentUser.email}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-label text-xs font-semibold text-on-surface-variant uppercase">
                Historial de pedidos ({orders.length})
              </h3>
              {orders.length === 0 ? (
                <p className="font-body text-sm text-on-surface-variant">
                  Todavía no has realizado ningún pedido en esta sesión.
                </p>
              ) : (
                <div className="flex flex-col gap-2 max-h-44 overflow-y-auto">
                  {orders.map((order) => (
                    <div
                      key={order.orderNumber}
                      className="bg-surface-container border border-outline-variant rounded p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-mono text-xs font-semibold text-on-surface tabular-nums">
                          {order.orderNumber}
                        </p>
                        <p className="font-body text-xs text-on-surface-variant">
                          {order.paymentMethod} · {order.items.length} prenda(s)
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-on-surface tabular-nums">
                        {order.totalLabel}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full bg-surface-container-high border border-outline-variant text-on-surface py-2.5 rounded font-label text-sm font-semibold hover:border-on-surface transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-medium text-on-surface-variant">
                Nombre (opcional)
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="bg-surface-container border border-outline-variant rounded px-4 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-medium text-on-surface-variant">
                Correo electrónico
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="bg-surface-container border border-outline-variant rounded px-4 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-medium text-on-surface-variant">
                Contraseña
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-surface-container border border-outline-variant rounded px-4 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full bg-primary text-on-primary py-2.5 rounded font-label text-sm font-semibold uppercase hover:bg-primary-container transition-colors"
            >
              Iniciar sesión / Registrarse
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
