import { CATEGORIES } from '../data/catalog';
import { CategoryName } from '../types/store';

interface CategoryGridProps {
  activeCategory: CategoryName | 'Todos';
  onSelectCategory: (category: CategoryName | 'Todos') => void;
}

export function CategoryGrid({ activeCategory, onSelectCategory }: CategoryGridProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-headline text-[26px] leading-[30px] lg:text-[36px] lg:leading-[40px] font-bold text-on-surface uppercase">
            Categorías
          </h2>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Explora toda la colección urbana de NEXOR7.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onSelectCategory('Todos');
            document.getElementById('tienda')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="font-label text-sm font-semibold text-on-surface border-b border-brand-red hover:text-on-surface-variant transition-colors whitespace-nowrap shrink-0"
        >
          Ver todo el catálogo
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-stretch">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <a
              key={category}
              href="#tienda"
              onClick={() => onSelectCategory(category)}
              className={`group flex items-center justify-between gap-2 p-4 rounded-md border transition-colors duration-100 ${
                isActive
                  ? 'bg-primary border-primary text-on-primary'
                  : 'bg-surface-container border-outline-variant text-on-surface hover:border-on-surface'
              }`}
            >
              <span className="font-headline text-lg font-semibold uppercase min-w-0 leading-snug">
                {category}
              </span>
              <span
                className="material-symbols-outlined text-[18px] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
