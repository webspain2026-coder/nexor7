import { BRAND_ASSETS } from '../data/catalog';
import { CategoryName } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onSelectCategory: (category: CategoryName) => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
}

const FOOTER_CATEGORIES: CategoryName[] = [
  'Camisetas',
  'Sudaderas',
  'Chándals',
  'Chaquetas',
  'Pantalones',
  'Bolsos y complementos',
];

export function Footer({ onSelectCategory, onOpenAuth, onOpenAdmin }: FooterProps) {
  return (
    <>
      <footer id="contacto" className="bg-surface-dim border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <ResilientImage
              src={BRAND_ASSETS.logo}
              alt="NEXOR7"
              className="h-10 w-auto self-start rounded-sm object-contain"
            />
            <p className="font-body text-sm text-on-surface-variant text-pretty">
              Viste diferente, viste NEXOR7. Ropa urbana, streetwear y moda juvenil para hombre y
              niño.
            </p>
            <div className="flex items-center gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram NEXOR7"
                className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-label text-xs font-medium text-on-surface hover:border-on-surface transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook NEXOR7"
                className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-label text-xs font-medium text-on-surface hover:border-on-surface transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok NEXOR7"
                className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-label text-xs font-medium text-on-surface hover:border-on-surface transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-base font-semibold text-on-surface uppercase">
              Categorías
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-on-surface-variant">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#tienda"
                    onClick={() => onSelectCategory(category)}
                    className="hover:text-on-surface transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-base font-semibold text-on-surface uppercase">
              Colecciones y Tienda
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-on-surface-variant">
              <li>
                <a
                  href="#tienda"
                  onClick={() => onSelectCategory('Colección hombre')}
                  className="hover:text-on-surface transition-colors"
                >
                  Colección hombre
                </a>
              </li>
              <li>
                <a
                  href="#tienda"
                  onClick={() => onSelectCategory('Colección niño')}
                  className="hover:text-on-surface transition-colors"
                >
                  Colección niño
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="hover:text-on-surface text-left transition-colors"
                >
                  Mi cuenta / Registro
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="hover:text-on-surface text-left transition-colors"
                >
                  Panel de administración
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-base font-semibold text-on-surface uppercase">
              Atención al Cliente
            </h3>
            <p className="font-body text-sm text-on-surface-variant">
              WhatsApp directo:{' '}
              <span className="font-mono text-on-surface tabular-nums">+34 633 59 60 44</span>
            </p>
            <p className="font-body text-sm text-on-surface-variant">
              Pasarela de pago segura preparada para tarjeta, Bizum y transferencia.
            </p>
          </div>
        </div>

        <div className="border-t border-outline-variant py-4 px-4 text-center">
          <p className="font-label text-xs font-medium text-on-surface-variant">
            © 2026 NEXOR7. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href="https://wa.me/34633596044?text=Hola%2C%20estoy%20interesado%20en%20un%20producto%20de%20NEXOR7.%20%C2%BFPod%C3%A9is%20darme%20informaci%C3%B3n%3F"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp con NEXOR7"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-whatsapp text-on-whatsapp px-4 py-2 rounded-full border border-on-whatsapp/20 shadow-lg hover:scale-105 transition-transform duration-100"
      >
        <svg className="w-6 h-6 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.344-1.766-.656-3.078-1.328-5.078-4.438-5.234-4.641-.156-.203-1.25-1.656-1.25-3.156s.781-2.234 1.063-2.547c.281-.313.609-.391.813-.391.203 0 .406 0 .594.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.656.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.609.328.156.516.125.703-.094.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="font-mono text-xs font-semibold tabular-nums">+34 633 59 60 44</span>
          <span className="font-label text-xs font-medium">¡Escríbenos!</span>
        </div>
      </a>
    </>
  );
}
