import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';
import { useProducts } from '../context/ProductsContext';
import type { ProductCondition } from '../types';

export function CatalogPage() {
  const { products } = useProducts();
  const [query, setQuery] = useState('');
  const [brand, setBrand] = useState('all');
  const [condition, setCondition] = useState<'all' | ProductCondition>('all');
  const [maxPrice, setMaxPrice] = useState('20000');

  const brands = useMemo(() => ['all', ...Array.from(new Set(products.map((product) => product.brand)))], [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesQuery = `${product.name} ${product.description} ${product.brand}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesBrand = brand === 'all' || product.brand === brand;
      const matchesCondition = condition === 'all' || product.condition === condition;
      const matchesPrice = product.price <= Number(maxPrice);

      return matchesQuery && matchesBrand && matchesCondition && matchesPrice;
    });
  }, [brand, condition, maxPrice, products, query]);

  return (
    <div className="section-shell space-y-8 py-10">
      <SectionHeading
        eyebrow="Loja"
        title="Catálogo neon para celular e desktop"
        description="Busca com glow, filtros por marca, preço e condição, e grid responsivo de 2 a 4 colunas."
      />

      <div className="grid gap-4 rounded-[28px] border border-cyan-400/20 bg-[#111111] p-4 md:grid-cols-4">
        <label className="relative md:col-span-2">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neon" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nome, marca ou descrição"
            className="w-full rounded-2xl border border-cyan-400/20 bg-black/40 py-3 pl-11 pr-4 text-white outline-none transition focus:border-neon focus:shadow-glow touch-safe"
          />
        </label>

        <select value={brand} onChange={(event) => setBrand(event.target.value)} className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 text-white outline-none touch-safe">
          {brands.map((item) => (
            <option key={item} value={item} className="bg-black text-white">
              {item === 'all' ? 'Todas as marcas' : item}
            </option>
          ))}
        </select>

        <select
          value={condition}
          onChange={(event) => setCondition(event.target.value as 'all' | ProductCondition)}
          className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 text-white outline-none touch-safe"
        >
          <option value="all" className="bg-black text-white">
            Todas as condições
          </option>
          <option value="seminovo" className="bg-black text-white">
            Seminovo
          </option>
          <option value="novo" className="bg-black text-white">
            Novo
          </option>
          <option value="usado" className="bg-black text-white">
            Usado
          </option>
        </select>

        <label className="md:col-span-4">
          <div className="mb-2 flex items-center justify-between text-sm text-white/60">
            <span>Preço máximo</span>
            <span>R$ {Number(maxPrice).toLocaleString('pt-BR')}</span>
          </div>
          <input
            type="range"
            min="0"
            max="20000"
            step="100"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            className="w-full accent-cyan-400"
          />
        </label>
      </div>

      <div className="grid gap-6 grid-cols-2 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
