import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="group overflow-hidden rounded-[28px] border border-cyan-400/20 bg-[#111111] shadow-card"
    >
      <Link to={`/produto/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-black">
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          {product.discountBadge ? (
            <span className="absolute left-4 top-4 rounded-full border border-neon/30 bg-black/70 px-3 py-1 text-xs font-semibold text-neon">
              {product.discountBadge}
            </span>
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-cyan-400/10" />
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">{product.category}</p>
          <Link to={`/produto/${product.slug}`}>
            <h3 className="mt-2 text-lg font-semibold text-white">{product.name}</h3>
          </Link>
          <p className="mt-2 text-sm text-white/60">{product.description}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-white/40 line-through">
              {product.compareAtPrice ? `R$ ${product.compareAtPrice.toLocaleString('pt-BR')}` : ''}
            </p>
            <p className="text-2xl font-semibold text-neon">R$ {product.price.toLocaleString('pt-BR')}</p>
          </div>
          <Link
            to={`/produto/${product.slug}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-neon/35 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon transition hover:bg-neon hover:text-black touch-safe"
          >
            Ver detalhes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
