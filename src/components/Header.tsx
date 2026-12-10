import { useState } from 'react';
import { BRAND_ASSETS } from '../data/catalog';
import { CategoryName, UserAccount } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeCategory: CategoryName | 'Todos';
  activeBadge: string;
  searchQuery: string;
  cartCount: number;
  currentUser: UserAccount | null;
  onSearchChange: (value: string) => void;
  onSelectCategory: (category: CategoryName | 'Todos') => void;
  onSelectBadge: (badge: 'Novedad' | 'Oferta') => void;
  onOpenAdmin: () => void;
  onOpenAuth: () => void;
  onOpenCart: () => void;
}

export function Header({
  activeCategory,
  activeBadge,
  searchQuery,
  cartCount,
  currentUser,
  onSearchChange,
  onSelectCategory,
  onSelectBadge,
  onOpenAdmin,
  onOpenAuth,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isInicioActive = activeCategory === 'Todos' && !activeBadge;
  const isHombreActive = activeCategory === 'Colección hombre';
  const isNinoActive = activeCategory === 'Colección niño';
  const isNovedadesActive = activeBadge === 'Novedad';
  const isOfertasActive = activeBadge === 'Oferta';

  const navLinkClass = (active: boolean) =>
    `font-label text-[14px] font-semibold px-3 py-1.5 rounded whitespace-nowrap shrink-0 transition-colors duration-100 ${
      active
        ? 'bg-primary text-on-primary'
        : 'text-on-surface-variant hover:text-on-surface'
    }`;

  return (
    <>
      {/* Barra superior de ventajas */}
      <div className="bg-surface-dim border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px] text-brand-red" aria-hidden="true">
              local_shipping
            </span>
            <span className="font-label text-xs font-medium whitespace-nowrap">
              Envíos 24/48h a toda España
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px] text-brand-red" aria-hidden="true">
              verified_user
            </span>
            <span className="font-label text-xs font-medium whitespace-nowrap">Pago Seguro</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px] text-brand-red" aria-hidden="true">
              star
            </span>
            <span className="font-label text-xs font-medium whitespace-nowrap">
              Calidad Streetwear Garantizada
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px] text-brand-red" aria-hidden="true">
              support_agent
            </span>
            <span className="font-label text-xs font-medium whitespace-nowrap">
              Atención Directa WhatsApp
            </span>
          </div>
        </div>
      </div>

      {/* Cabecera principal */}
      <header className="sticky top-0 z-40 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-2 flex items-center justify-between gap-4">
          {/* Botón menú móvil + Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container text-on-surface border border-outline-variant hover:border-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
            <a
              href="#inicio"
              onClick={() => onSelectCategory('Todos')}
              className="flex items-center gap-2 shrink-0"
            >
              <ResilientImage
                src={BRAND_ASSETS.logo}
                alt="NEXOR7"
                className="h-10 w-auto rounded-sm object-contain"
              />
            </a>
          </div>

          {/* Navegación escritorio */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
            <a
              href="#inicio"
              onClick={() => onSelectCategory('Todos')}
              className={navLinkClass(isInicioActive)}
            >
              Inicio
            </a>
            <a
              href="#tienda"
              onClick={() => onSelectCategory('Todos')}
              className={navLinkClass(false)}
            >
              Tienda
            </a>
            <a
              href="#tienda"
              onClick={() => onSelectCategory('Colección hombre')}
              className={navLinkClass(isHombreActive)}
            >
              Hombre
            </a>
            <a
              href="#tienda"
              onClick={() => onSelectCategory('Colección niño')}
              className={navLinkClass(isNinoActive)}
            >
              Niño
            </a>
            <a
              href="#novedades"
              onClick={() => onSelectBadge('Novedad')}
              className={navLinkClass(isNovedadesActive)}
            >
              Novedades
            </a>
            <a
              href="#ofertas"
              onClick={() => onSelectBadge('Oferta')}
              className={navLinkClass(isOfertasActive)}
            >
              Ofertas
            </a>
            <a href="#contacto" className={navLinkClass(false)}>
              Contacto
            </a>
          </nav>

          {/* Buscador + Acciones */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex relative items-center w-52 lg:w-60">
              <span
                className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[18px] pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar prendas..."
                aria-label="Buscar productos"
                className="w-full bg-surface-container border border-outline-variant rounded pl-9 pr-3 py-1.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-on-surface focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={onOpenAdmin}
              title="Panel de Administración"
              aria-label="Abrir panel de administración"
              className="inline-flex items-center justify-center gap-1.5 px-2.5 h-10 rounded bg-surface-container text-on-surface border border-outline-variant hover:border-on-surface transition-colors duration-100 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                tune
              </span>
              <span className="hidden xl:inline font-label text-xs font-medium">Admin</span>
            </button>

            <button
              type="button"
              onClick={onOpenAuth}
              aria-label={currentUser ? `Cuenta de ${currentUser.name}` : 'Cuenta de usuario'}
              title={currentUser ? currentUser.email : 'Acceso clientes'}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:border-on-surface transition-colors duration-100 shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person
              </span>
              {currentUser && (
                <span className="sr-only">Sesión iniciada como {currentUser.email}</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Abrir carrito de compra"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:border-on-surface transition-colors duration-100 shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-primary text-on-primary tabular-nums font-label text-xs font-semibold">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-variant bg-surface-container-low px-4 py-4 flex flex-col gap-2">
            <div className="relative flex items-center w-full mb-1">
              <span
                className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[18px] pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar prendas NEXOR7..."
                aria-label="Buscar prendas en móvil"
                className="w-full bg-surface-container border border-outline-variant rounded pl-9 pr-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-on-surface focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <a
                href="#inicio"
                onClick={() => {
                  onSelectCategory('Todos');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded bg-primary text-on-primary font-label text-sm font-semibold text-center"
              >
                Inicio
              </a>
              <a
                href="#tienda"
                onClick={() => {
                  onSelectCategory('Todos');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded bg-surface-container text-on-surface font-label text-sm font-semibold text-center"
              >
                Tienda
              </a>
              <a
                href="#tienda"
                onClick={() => {
                  onSelectCategory('Colección hombre');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded bg-surface-container text-on-surface font-label text-sm font-semibold text-center"
              >
                Hombre
              </a>
              <a
                href="#tienda"
                onClick={() => {
                  onSelectCategory('Colección niño');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded bg-surface-container text-on-surface font-label text-sm font-semibold text-center"
              >
                Niño
              </a>
              <a
                href="#novedades"
                onClick={() => {
                  onSelectBadge('Novedad');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded bg-surface-container text-on-surface font-label text-sm font-semibold text-center"
              >
                Novedades
              </a>
              <a
                href="#ofertas"
                onClick={() => {
                  onSelectBadge('Oferta');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded bg-surface-container text-on-surface font-label text-sm font-semibold text-center"
              >
                Ofertas
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 px-3 py-2 rounded bg-surface-container text-on-surface font-label text-sm font-semibold text-center"
              >
                Contacto
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
