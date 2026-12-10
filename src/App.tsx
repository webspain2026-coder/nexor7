import { useEffect, useMemo, useState } from 'react';
import { AdminModal } from './components/AdminModal';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { CategoryGrid } from './components/CategoryGrid';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid } from './components/ProductGrid';
import { PromoHighlights } from './components/PromoHighlights';
import { INITIAL_PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategoryName,
  OrderRecord,
  Product,
  ProductSelection,
  UserAccount,
} from './types/store';

const STORAGE_KEYS = {
  products: 'nexor7_products_v1',
  cart: 'nexor7_cart_v1',
  user: 'nexor7_user_v1',
  orders: 'nexor7_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    readStorage<UserAccount | null>(STORAGE_KEYS.user, null)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );

  const [activeCategory, setActiveCategory] = useState<CategoryName | 'Todos'>('Todos');
  const [activeBadge, setActiveBadge] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [selections, setSelections] = useState<Record<string, ProductSelection>>(() => {
    const initial: Record<string, ProductSelection> = {};
    products.forEach((p) => {
      initial[p.id] = { size: p.sizes[0] || 'Única', qty: 1 };
    });
    return initial;
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [detailProductId, setDetailProductId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser));
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat =
        activeCategory === 'Todos' ||
        p.category === activeCategory ||
        p.collection === activeCategory;
      const matchBadge = !activeBadge || p.badge === activeBadge;
      const matchSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      return matchCat && matchBadge && matchSearch;
    });
  }, [products, activeCategory, activeBadge, searchQuery]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const detailProduct = useMemo(
    () => products.find((p) => p.id === detailProductId) ?? null,
    [products, detailProductId]
  );

  const handleSelectCategory = (category: CategoryName | 'Todos') => {
    setActiveCategory(category);
    setActiveBadge('');
  };

  const handleSelectBadge = (badge: 'Novedad' | 'Oferta') => {
    setActiveCategory('Todos');
    setActiveBadge(badge);
  };

  const handleResetFilters = () => {
    setActiveCategory('Todos');
    setActiveBadge('');
    setSearchQuery('');
  };

  const handleSelectSize = (productId: string, size: string) => {
    setSelections((prev) => ({
      ...prev,
      [productId]: {
        size,
        qty: prev[productId]?.qty ?? 1,
      },
    }));
  };

  const handleChangeQty = (productId: string, delta: number) => {
    const product = products.find((p) => p.id === productId);
    setSelections((prev) => {
      const current = prev[productId] ?? { size: product?.sizes[0] || 'Única', qty: 1 };
      return {
        ...prev,
        [productId]: {
          ...current,
          qty: Math.max(1, current.qty + delta),
        },
      };
    });
  };

  const addProductToCart = (productId: string, openDrawerAfter: boolean) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const selection = selections[productId] ?? { size: product.sizes[0] || 'Única', qty: 1 };

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === selection.size
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + selection.qty } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          size: selection.size,
          qty: selection.qty,
        },
      ];
    });

    if (openDrawerAfter) {
      setCartOpen(true);
    }
  };

  const handleBuyNow = (productId: string) => {
    addProductToCart(productId, false);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleUpdateCartQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSaveProducts = (updated: Product[]) => {
    setProducts(updated);
    setSelections((prev) => {
      const next = { ...prev };
      updated.forEach((p) => {
        const current = next[p.id];
        if (!current || !p.sizes.includes(current.size)) {
          next[p.id] = { size: p.sizes[0] || 'Única', qty: current?.qty ?? 1 };
        }
      });
      return next;
    });
    setCart((prev) =>
      prev.map((item) => {
        const matched = updated.find((p) => p.id === item.id);
        return matched ? { ...item, price: matched.price, name: matched.name } : item;
      })
    );
  };

  const handleResetDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    const resetSelections: Record<string, ProductSelection> = {};
    INITIAL_PRODUCTS.forEach((p) => {
      resetSelections[p.id] = { size: p.sizes[0] || 'Única', qty: 1 };
    });
    setSelections(resetSelections);
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeCategory={activeCategory}
        activeBadge={activeBadge}
        searchQuery={searchQuery}
        cartCount={totalCartItems}
        currentUser={currentUser}
        onSearchChange={setSearchQuery}
        onSelectCategory={handleSelectCategory}
        onSelectBadge={handleSelectBadge}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onOpenAdmin={() => setAdminOpen(true)} />
        <CategoryGrid
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />
        <ProductGrid
          products={filteredProducts}
          activeCategory={activeCategory}
          activeBadge={activeBadge}
          searchQuery={searchQuery}
          selections={selections}
          onSelectSize={handleSelectSize}
          onChangeQty={handleChangeQty}
          onAddToCart={(id) => addProductToCart(id, true)}
          onBuyNow={handleBuyNow}
          onOpenDetail={(id) => setDetailProductId(id)}
          onOpenAdmin={() => setAdminOpen(true)}
          onResetFilters={handleResetFilters}
        />
        <PromoHighlights onSelectBadge={handleSelectBadge} />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onOpenCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <ProductDetailModal
        product={detailProduct}
        selection={detailProduct ? selections[detailProduct.id] ?? null : null}
        onClose={() => setDetailProductId(null)}
        onSelectSize={handleSelectSize}
        onChangeQty={handleChangeQty}
        onAddToCart={(id) => addProductToCart(id, true)}
        onBuyNow={handleBuyNow}
      />

      <AdminModal
        open={adminOpen}
        products={products}
        onClose={() => setAdminOpen(false)}
        onSaveProducts={handleSaveProducts}
        onResetDefaults={handleResetDefaults}
      />

      <AuthModal
        open={authOpen}
        currentUser={currentUser}
        orders={orders}
        onClose={() => setAuthOpen(false)}
        onLogin={setCurrentUser}
        onLogout={() => setCurrentUser(null)}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onCompleteOrder={handleCompleteOrder}
      />
    </div>
  );
}
