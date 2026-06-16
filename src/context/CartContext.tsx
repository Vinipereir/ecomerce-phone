import { createContext, useContext, useEffect, useState } from 'react';
import type { CartItem, Product } from '../types';
import { createId, readStorage, writeStorage } from '../utils/storage';

const CART_KEY = 'amg-cart';

type CartState = {
  items: CartItem[];
  ready: boolean;
  addToCart: (product: Product, options?: { color?: string; storage?: string; quantity?: number }) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  shipping: number;
  total: number;
  itemCount: number;
};

const CartContext = createContext<CartState | undefined>(undefined);

function seedCart() {
  return readStorage<CartItem[]>(CART_KEY, []);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const seeded = seedCart();
    setItems(seeded);
    setReady(true);
  }, []);

  const persist = (nextItems: CartItem[]) => {
    setItems(nextItems);
    writeStorage(CART_KEY, nextItems);
  };

  function addToCart(product: Product, options?: { color?: string; storage?: string; quantity?: number }) {
    const color = options?.color ?? product.colors[0] ?? 'Padrão';
    const storage = options?.storage ?? product.storageOptions[0] ?? 'Padrão';
    const quantity = options?.quantity ?? 1;

    const existingItem = items.find(
      (item) =>
        item.productId === product.id &&
        item.selectedColor === color &&
        item.selectedStorage === storage,
    );

    if (existingItem) {
      persist(
        items.map((item) =>
          item.id === existingItem.id ? { ...item, quantity: item.quantity + quantity } : item,
        ),
      );
      return;
    }

    const nextItem: CartItem = {
      id: createId('cart'),
      productId: product.id,
      productSlug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity,
      selectedColor: color,
      selectedStorage: storage,
    };

    persist([nextItem, ...items]);
  }

  function removeFromCart(itemId: string) {
    persist(items.filter((item) => item.id !== itemId));
  }

  function updateQuantity(itemId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    persist(items.map((item) => (item.id === itemId ? { ...item, quantity } : item)));
  }

  function clearCart() {
    persist([]);
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = items.length > 0 ? (subtotal >= 5000 ? 0 : 39.9) : 0;
  const total = subtotal + shipping;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        ready,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        shipping,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart precisa ser usado dentro de CartProvider.');
  }

  return context;
}
