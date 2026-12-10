import { useEffect, useState } from 'react';
import { CATEGORIES } from '../data/catalog';
import { CategoryName, Product, ProductBadge } from '../types/store';

interface AdminModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSaveProducts: (updated: Product[]) => void;
  onResetDefaults: () => void;
}

interface DraftRow {
  price: string;
  sizesText: string;
  stock: string;
  badge: ProductBadge;
}

export function AdminModal({
  open,
  products,
  onClose,
  onSaveProducts,
  onResetDefaults,
}: AdminModalProps) {
  const [drafts, setDrafts] = useState<Record<string, DraftRow>>({});
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<CategoryName>('Pantalones');
  const [newCollection, setNewCollection] = useState<CategoryName>('Colección hombre');
  const [newBadge, setNewBadge] = useState<ProductBadge>('Novedad');
  const [newPrice, setNewPrice] = useState('');
  const [newSizes, setNewSizes] = useState('S, M, L, XL');
  const [newDescription, setNewDescription] = useState('');

  useEffect(() => {
    if (!open) return;
    const nextDrafts: Record<string, DraftRow> = {};
    products.forEach((p) => {
      nextDrafts[p.id] = {
        price: p.price,
        sizesText: p.sizes.join(', '),
        stock: p.stock,
        badge: p.badge,
      };
    });
    setDrafts(nextDrafts);
  }, [open, products]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateDraft = (id: string, field: keyof DraftRow, value: string) => {
    setDrafts((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

  const handleSave = () => {
    const updated = products.map((p) => {
      const draft = drafts[p.id];
      if (!draft) return p;
      const parsedSizes = draft.sizesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return {
        ...p,
        price: draft.price.trim(),
        sizes: parsedSizes.length > 0 ? parsedSizes : p.sizes,
        stock: draft.stock.trim() || 'Configurable',
        badge: draft.badge,
      };
    });
    onSaveProducts(updated);
    onClose();
  };

  const handleAddNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const parsedSizes = newSizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const created: Product = {
      id: `p-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      collection: newCollection,
      badge: newBadge,
      description:
        newDescription.trim() ||
        'Prenda urbana NEXOR7 configurada desde el panel de administración.',
      image: products[0]?.image || '',
      price: newPrice.trim(),
      sizes: parsedSizes.length > 0 ? parsedSizes : ['S', 'M', 'L', 'XL'],
      stock: 'Disponible',
    };
    onSaveProducts([...products, created]);
    setNewName('');
    setNewPrice('');
    setNewDescription('');
    setShowNewForm(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Panel de Administración NEXOR7"
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dim/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-outline-variant pb-3">
          <div>
            <h2 className="font-headline text-2xl font-semibold text-on-surface uppercase">
              Panel de Administración NEXOR7
            </h2>
            <p className="font-body text-sm text-on-surface-variant">
              Edita precios, tallas disponibles y stock sin datos inventados.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="p-1.5 rounded hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {products.map((product) => {
            const draft = drafts[product.id] ?? {
              price: product.price,
              sizesText: product.sizes.join(', '),
              stock: product.stock,
              badge: product.badge,
            };

            return (
              <div
                key={product.id}
                className="bg-surface-container border border-outline-variant rounded p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-center"
              >
                <div className="sm:col-span-1">
                  <div className="font-title text-sm font-semibold text-on-surface">
                    {product.name}
                  </div>
                  <div className="font-label text-xs text-on-surface-variant mt-0.5">
                    {product.category}
                  </div>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    Precio (€)
                  </span>
                  <input
                    type="text"
                    value={draft.price}
                    onChange={(e) => updateDraft(product.id, 'price', e.target.value)}
                    placeholder="Ej. 49.95"
                    className="bg-surface-container-low border border-outline-variant rounded px-2.5 py-1.5 text-sm text-on-surface focus:border-on-surface focus:outline-none tabular-nums"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    Tallas (separadas por coma)
                  </span>
                  <input
                    type="text"
                    value={draft.sizesText}
                    onChange={(e) => updateDraft(product.id, 'sizesText', e.target.value)}
                    className="bg-surface-container-low border border-outline-variant rounded px-2.5 py-1.5 text-sm text-on-surface focus:border-on-surface focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    Stock / Estado
                  </span>
                  <input
                    type="text"
                    value={draft.stock}
                    onChange={(e) => updateDraft(product.id, 'stock', e.target.value)}
                    placeholder="Ej. En stock (12)"
                    className="bg-surface-container-low border border-outline-variant rounded px-2.5 py-1.5 text-sm text-on-surface focus:border-on-surface focus:outline-none"
                  />
                </label>
              </div>
            );
          })}
        </div>

        {showNewForm && (
          <form
            onSubmit={handleAddNew}
            className="bg-surface-container border border-outline-variant rounded p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-title text-sm font-semibold text-on-surface uppercase">
                Nueva prenda en catálogo
              </h3>
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="font-label text-xs text-on-surface-variant hover:text-on-surface"
              >
                Cancelar
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Nombre de la prenda"
                className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />
              <input
                type="text"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Precio € (opcional)"
                className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as CategoryName)}
                className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={newCollection}
                onChange={(e) => setNewCollection(e.target.value as CategoryName)}
                className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              >
                <option value="Colección hombre">Colección hombre</option>
                <option value="Colección niño">Colección niño</option>
                <option value="Bolsos y complementos">Bolsos y complementos</option>
              </select>
              <select
                value={newBadge}
                onChange={(e) => setNewBadge(e.target.value as ProductBadge)}
                className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              >
                <option value="Novedad">Novedad</option>
                <option value="Destacado">Destacado</option>
                <option value="Oferta">Oferta</option>
              </select>
              <input
                type="text"
                value={newSizes}
                onChange={(e) => setNewSizes(e.target.value)}
                placeholder="Tallas: S, M, L, XL"
                className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
              />
            </div>
            <input
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Descripción corta de la prenda"
              className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-on-surface focus:outline-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-surface-container-high border border-outline-variant text-on-surface px-4 py-2 rounded font-label text-xs font-semibold uppercase hover:border-on-surface"
              >
                Añadir al catálogo
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-outline-variant">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm((prev) => !prev)}
              className="bg-surface-container border border-outline-variant text-on-surface px-3 py-2 rounded font-label text-xs font-semibold hover:border-on-surface transition-colors"
            >
              {showNewForm ? 'Ocultar formulario' : '+ Añadir prenda'}
            </button>
            <button
              type="button"
              onClick={onResetDefaults}
              className="bg-surface-container border border-outline-variant text-on-surface-variant px-3 py-2 rounded font-label text-xs font-medium hover:text-on-surface hover:border-on-surface transition-colors"
            >
              Restaurar catálogo
            </button>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="bg-primary text-on-primary px-6 py-2 rounded font-label text-sm font-semibold uppercase hover:bg-primary-container transition-colors"
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  );
}
