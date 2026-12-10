import { CategoryName, Product } from '../types/store';

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCHOo1hyqFqMuya-7DMUVtVPlwZvGc6OWlccYATuA9_TujNIr5zcp8kVZzJVPHv2cWZaGpSi7zdyej4nS8Qcttm1ZeS9eiMIdVjX_xhobgFiIiDc9Ds7hr4Mfx8DjhL0Ov0YJSTVxU9xpOuGfW5n7D6GdCCYs9SNDT3WsDdmJB9FwPNCDX4xtdyx6OwFx5DZpGousYi8S8YJWD4tt18kl7en4iy7KmEJna_DrfCRe5RJaVtYWhwG6cejQ',
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrBNUJo5cDN7_sKuFXyTf3wHAYiOl8zOinD6PFjoQCa8yR_Ru-vBsw3Xq66RDFSMMs-YaAPrD8j0hmNO2WC4WarCqJ1uLPG79TlIo-UhTw159h8zsyOQnA0XTFlQ6Z4lFKNIf_Jv91ueT4l_6zBIUggwOVspVsnC5Y9STVS1SLNGpjuJrijW4og_uwK5SN6lQqp6gpTw60W6_NIpMV5ZOy5kq9_BXFNb4UenzbkRP8FOfcX2jXUIWfC3',
} as const;

export const CATEGORIES: CategoryName[] = [
  'Camisetas',
  'Sudaderas',
  'Chándals',
  'Chaquetas',
  'Pantalones',
  'Bolsos y complementos',
  'Colección hombre',
  'Colección niño',
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Chaqueta Puffer Gothic NEXOR7',
    category: 'Chaquetas',
    collection: 'Colección hombre',
    badge: 'Destacado',
    description:
      'Chaqueta acolchada urbana negra con tipografía gótica NEXOR7 y estrellas en el pecho.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBvuwVjrRAFhcqRzaiR4XeAghM4BJhdnGocxesA8DVQevP95Xm2JsxbP3Txd5E1P8kjwtLPoVgJ6LS09LDE6dFihd1FSO5qHDJ9ja6fMyo4sraObQNMPTp084hPsBkDh-1LIRJXE6EIfaRNeJj6soKiuqHJgCDJG0IBrIlTztoE4QaNgaUatJbJzSc8vlP2cyTCR-cXT-ZEN7mno4Apo4zE235aMejihkyUsQ8dPoPRWS79dHAw2Zgx2SUakBNY',
    price: '',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 'Configurable',
  },
  {
    id: 'p2',
    name: 'Chándal Completo Rojo NEXOR7',
    category: 'Chándals',
    collection: 'Colección hombre',
    badge: 'Novedad',
    description:
      'Conjunto de sudadera con capucha y cremallera + pantalón jogger rojo intenso con logo NEXOR7.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBISY5xVogX_t0QA5T6ZsV4DO_s-nHPSf5mrCCHRxGbIpBXoQVLABr51r25H8tb2khgxozhZ47mrJfN_GUAmUPILrqUaql7penUklyag0YC5EhUBxNwRQIpWrOjzXvB_1CIDLzjTtNiq24fyGxtU1uErFYOJvyWIMbs7_DjRP2VrMRAdFvFDrktz03zKFWlpiztBZ3k_VRcfdvql2UA327_sexBGNSgRUsfbaF99sWtRkHphIjkkkcq_ZM_sw',
    price: '',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 'Configurable',
  },
  {
    id: 'p3',
    name: 'Sudadera Niño Piping NEXOR7',
    category: 'Sudaderas',
    collection: 'Colección niño',
    badge: 'Destacado',
    description:
      'Sudadera negra juvenil con capucha, ribete blanco en mangas y estampado gótico NEXOR7.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCelXAbdh7Saxy-koiYYJkvvJ5CjMfc2xwJOV1EjA5McXHalVPn1jrsO4kolCZ9kMaaGKzDcr5EFx2fRSBssvwlKp3rTclCtTlqRb5F2kTZvgxCgQ2e_TcIF9dr2JLH0SZH6Dq_MQ4IyqtB50qaU8-pI0Ehg9Z12PD9cEs3VgFwlxQsWaaOMr-8jfMUMEl12n0-QQlynjewxpUf3nCHNbUmkwKi5ErmCcK5qABr5FpmcZlq1-7RKv8WAKFwGA',
    price: '',
    sizes: ['6-8', '8-10', '10-12', '12-14'],
    stock: 'Configurable',
  },
  {
    id: 'p4',
    name: 'Camiseta Oversize + Bandolera NEXOR7',
    category: 'Camisetas',
    collection: 'Bolsos y complementos',
    badge: 'Oferta',
    description:
      'Camiseta negra efecto spray con gráfico NEXOR7 y bandolera urbana con correa estampada.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCsQLG2sS0ZLnWTCXFPr1UGFMeaDdJub_n0EDLPdmgIBAehTMpVmcjzmiqxnnhp4H8KyvppWuyT0-mGJQBbypIzwVZsW4TgTLX2FrtMOfcFEN2OJz278EzBb6FIGuqu-qmCyUG15iGztlIo8miGVbR6XUOgApQlQWJN0AIQ1_XS8SPLVhI3kBjKmPGegCmHpS3x76LwAdabBLcC9_9f23Hm6XbRwgHBpzTjsrjm-nwyTdCZqGJqR5_78FgvuQ',
    price: '',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 'Configurable',
  },
];

export function formatPrice(price: string): string {
  const cleaned = String(price ?? '').trim().replace(',', '.');
  if (!cleaned) return 'Precio configurable';
  const parsed = Number.parseFloat(cleaned);
  if (Number.isFinite(parsed)) {
    return `${parsed.toFixed(2).replace('.', ',')} €`;
  }
  return `${cleaned} €`;
}

export function parseNumericPrice(price: string): number | null {
  const cleaned = String(price ?? '').trim().replace(',', '.');
  if (!cleaned) return null;
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}
