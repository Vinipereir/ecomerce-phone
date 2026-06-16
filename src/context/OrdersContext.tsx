import { createContext, useContext, useEffect, useState } from 'react';
import { ordersSeed } from '../data/mockData';
import type { CartItem, CheckoutAddress, Order, PaymentMethod } from '../types';
import { createId, readStorage, writeStorage } from '../utils/storage';

const ORDERS_KEY = 'amg-orders';

type OrderInput = {
  customerName: string;
  customerEmail: string;
  paymentMethod: PaymentMethod;
  installmentCount: number;
  discount: number;
  address: CheckoutAddress;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
};

type OrdersState = {
  orders: Order[];
  ready: boolean;
  createOrder: (input: OrderInput) => Order;
};

const OrdersContext = createContext<OrdersState | undefined>(undefined);

function seedOrdersIfNeeded() {
  const existing = readStorage<Order[]>(ORDERS_KEY, []);
  if (existing.length > 0) {
    return existing;
  }

  writeStorage(ORDERS_KEY, ordersSeed);
  return ordersSeed;
}

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const seeded = seedOrdersIfNeeded();
    setOrders(seeded);
    setReady(true);
  }, []);

  const persist = (nextOrders: Order[]) => {
    setOrders(nextOrders);
    writeStorage(ORDERS_KEY, nextOrders);
  };

  function createOrder(input: OrderInput) {
    const nextOrder: Order = {
      id: createId('order'),
      createdAt: new Date().toISOString(),
      status: 'Novo',
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      paymentMethod: input.paymentMethod,
      installmentCount: input.installmentCount,
      discount: input.discount,
      address: input.address,
      items: input.items,
      subtotal: input.subtotal,
      shipping: input.shipping,
      total: input.total,
    };

    persist([nextOrder, ...orders]);
    return nextOrder;
  }

  return <OrdersContext.Provider value={{ orders, ready, createOrder }}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders precisa ser usado dentro de OrdersProvider.');
  }

  return context;
}
