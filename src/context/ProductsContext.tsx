import { createContext, useContext, useEffect, useState } from 'react';
import { productsSeed } from '../data/mockData';
import type { Product } from '../types';
import { createId, readStorage, writeStorage } from '../utils/storage';

const PRODUCTS_KEY = 'amg-products';

type ProductsState = {
  products: Product[];
  ready: boolean;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'reviewCount' | 'rating'> & Partial<Pick<Product, 'id' | 'createdAt' | 'reviewCount' | 'rating'>>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  removeProduct: (id: string) => void;
  getProductBySlug: (slug: string) => Product | undefined;
  getProductById: (id: string) => Product | undefined;
};

const ProductsContext = createContext<ProductsState | undefined>(undefined);

function seedProductsIfNeeded() {
  const existing = readStorage<Product[]>(PRODUCTS_KEY, []);
  if (existing.length > 0) {
    return existing.map((product) => {
      const fallback = productsSeed.find((candidate) => candidate.slug === product.slug) ?? productsSeed[0];
      return {
        ...fallback,
        ...product,
        images: product.images?.length ? product.images : fallback.images,
        features: product.features?.length ? product.features : fallback.features,
        colors: product.colors?.length ? product.colors : fallback.colors,
        storageOptions: product.storageOptions?.length ? product.storageOptions : fallback.storageOptions,
        specs: product.specs ?? fallback.specs,
        acceptedPayments: product.acceptedPayments?.length ? product.acceptedPayments : fallback.acceptedPayments,
        stock: product.stock ?? fallback.stock,
      };
    });
  }

  writeStorage(PRODUCTS_KEY, productsSeed);
  return productsSeed;
}

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const seeded = seedProductsIfNeeded();
    setProducts(seeded);
    setReady(true);
  }, []);

  const persist = (nextProducts: Product[]) => {
    setProducts(nextProducts);
    writeStorage(PRODUCTS_KEY, nextProducts);
  };

  function addProduct(product: Omit<Product, 'id' | 'createdAt' | 'reviewCount' | 'rating'> & Partial<Pick<Product, 'id' | 'createdAt' | 'reviewCount' | 'rating'>>) {
    const nextProduct: Product = {
      ...product,
      id: product.id ?? createId('product'),
      createdAt: product.createdAt ?? new Date().toISOString(),
      reviewCount: product.reviewCount ?? 0,
      rating: product.rating ?? 5,
      images: product.images?.length ? product.images : productsSeed[0].images,
      features: product.features?.length ? product.features : ['Inserido pelo admin'],
      colors: product.colors?.length ? product.colors : ['Padrão'],
      storageOptions: product.storageOptions?.length ? product.storageOptions : ['Padrão'],
      specs: product.specs ?? productsSeed[0].specs,
      acceptedPayments: product.acceptedPayments?.length ? product.acceptedPayments : ['pix', 'cartao', 'boleto'],
      stock: product.stock ?? 1,
    };

    persist([nextProduct, ...products]);
  }

  function updateProduct(id: string, patch: Partial<Product>) {
    persist(products.map((product) => (product.id === id ? { ...product, ...patch } : product)));
  }

  function removeProduct(id: string) {
    persist(products.filter((product) => product.id !== id));
  }

  function getProductBySlug(slug: string) {
    return products.find((product) => product.slug === slug);
  }

  function getProductById(id: string) {
    return products.find((product) => product.id === id);
  }

  return (
    <ProductsContext.Provider
      value={{ products, ready, addProduct, updateProduct, removeProduct, getProductBySlug, getProductById }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts precisa ser usado dentro de ProductsProvider.');
  }

  return context;
}
