import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { SectionHeading } from '../components/SectionHeading';
import { paymentMethods } from '../data/mockData';
import { useOrders } from '../context/OrdersContext';
import { useProducts } from '../context/ProductsContext';
import type { PaymentMethod, Product } from '../types';
import { formatCurrency } from '../utils/payment';

type ProductForm = {
  name: string;
  slug: string;
  brand: string;
  category: Product['category'];
  condition: Product['condition'];
  price: number;
  compareAtPrice?: number;
  description: string;
  screen: string;
  processor: string;
  camera: string;
  battery: string;
  ram: string;
  os: string;
  stock: number;
};

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Falha ao ler imagem.'));
    reader.readAsDataURL(file);
  });
}

export function AdminPage() {
  const { products, addProduct, updateProduct, removeProduct } = useProducts();
  const { orders } = useOrders();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedPayments, setSelectedPayments] = useState<PaymentMethod[]>(['pix', 'cartao', 'boleto']);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const current = useMemo(() => products.find((product) => product.id === editingId) ?? null, [editingId, products]);
  const { register, handleSubmit, reset, setValue } = useForm<ProductForm>({
    defaultValues: {
      name: '',
      slug: '',
      brand: 'Apple',
      category: 'iPhone',
      condition: 'novo',
      price: 0,
      compareAtPrice: 0,
      description: '',
      screen: '',
      processor: '',
      camera: '',
      battery: '',
      ram: '',
      os: '',
      stock: 1,
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    const images = selectedImages.length > 0 ? selectedImages : current?.images ?? [];
    const payload: Omit<Product, 'id' | 'createdAt' | 'reviewCount' | 'rating'> = {
      name: data.name,
      slug: data.slug,
      brand: data.brand,
      category: data.category,
      condition: data.condition,
      price: Number(data.price),
      compareAtPrice: data.compareAtPrice ? Number(data.compareAtPrice) : undefined,
      description: data.description,
      features: ['Inserido pelo admin'],
      colors: ['Padrão'],
      storageOptions: ['Padrão'],
      images: images.length > 0 ? images : ['https://source.unsplash.com/800x600/?iphone+15&sig=99'],
      specs: {
        screen: data.screen,
        processor: data.processor,
        camera: data.camera,
        battery: data.battery,
        ram: data.ram,
        os: data.os,
      },
      stock: Number(data.stock),
      acceptedPayments: selectedPayments,
      featured: false,
      discountBadge: undefined,
    };

    if (current) {
      updateProduct(current.id, payload);
      setEditingId(null);
    } else {
      addProduct(payload);
    }

    setSelectedImages([]);
    setSelectedPayments(['pix', 'cartao', 'boleto']);
    reset();
  });

  return (
    <div className="section-shell space-y-10 py-10">
      <SectionHeading eyebrow="Admin" title="Painel protegido da NT CELL" description="Gestão visual de produtos, imagens, pagamento e pedidos sem tocar no código." />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="neon-card rounded-[24px] p-6">
          <p className="text-sm text-white/55">Total de produtos</p>
          <p className="mt-3 text-3xl font-semibold text-neon">{products.length}</p>
        </div>
        <div className="neon-card rounded-[24px] p-6">
          <p className="text-sm text-white/55">Pedidos</p>
          <p className="mt-3 text-3xl font-semibold text-neon">{orders.length}</p>
        </div>
        <div className="neon-card rounded-[24px] p-6">
          <p className="text-sm text-white/55">Usuários</p>
          <p className="mt-3 text-3xl font-semibold text-neon">2+</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr,1fr]">
        <form onSubmit={onSubmit} className="neon-card space-y-4 rounded-[30px] p-6">
          <h3 className="neon-title text-xl font-semibold">{current ? 'Editar produto' : 'Adicionar produto'}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <input {...register('name', { required: true })} placeholder="Nome" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('slug', { required: true })} placeholder="Slug" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('brand', { required: true })} placeholder="Marca" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <select {...register('category')} className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe">
              <option value="iPhone">iPhone</option>
              <option value="Android">Android</option>
              <option value="Acessórios">Acessórios</option>
              <option value="Assistência Técnica">Assistência Técnica</option>
            </select>
            <select {...register('condition')} className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe">
              <option value="novo">Novo</option>
              <option value="seminovo">Seminovo</option>
              <option value="usado">Usado</option>
            </select>
            <input {...register('price', { valueAsNumber: true })} type="number" placeholder="Preço" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('compareAtPrice', { valueAsNumber: true })} type="number" placeholder="Preço original" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('stock', { valueAsNumber: true })} type="number" placeholder="Estoque" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
          </div>

          <textarea {...register('description', { required: true })} rows={4} placeholder="Descrição" className="w-full rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />

          <div className="grid gap-4 sm:grid-cols-2">
            <input {...register('screen')} placeholder="Tela" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('processor')} placeholder="Processador" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('camera')} placeholder="Câmera" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('battery')} placeholder="Bateria" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('ram')} placeholder="RAM" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
            <input {...register('os')} placeholder="Sistema operacional" className="rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 outline-none touch-safe" />
          </div>

          <div className="rounded-[24px] border border-cyan-400/20 bg-black/30 p-4">
            <p className="mb-3 text-sm text-white/65">Formas de pagamento aceitas</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {paymentMethods.map((method) => (
                <label key={method.id} className="flex items-center gap-2 rounded-2xl border border-white/10 px-3 py-3 text-sm text-white/75">
                  <input
                    type="checkbox"
                    checked={selectedPayments.includes(method.id)}
                    onChange={(event) => {
                      setSelectedPayments((currentPayments) =>
                        event.target.checked ? [...currentPayments, method.id] : currentPayments.filter((payment) => payment !== method.id),
                      );
                    }}
                  />
                  {method.label}
                </label>
              ))}
            </div>
          </div>

          <label className="block space-y-2 rounded-[24px] border border-cyan-400/20 bg-black/30 p-4">
            <span className="text-sm text-white/65">Upload de imagens</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={async (event) => {
                const files = Array.from(event.target.files ?? []);
                if (files.length === 0) {
                  setSelectedImages([]);
                  return;
                }

                const nextImages = await Promise.all(files.map(readFileAsDataUrl));
                setSelectedImages(nextImages);
              }}
              className="w-full text-sm text-white/70 file:mr-4 file:rounded-full file:border-0 file:bg-neon file:px-4 file:py-2 file:font-semibold file:text-black"
            />
          </label>

          {selectedImages.length > 0 || current ? (
            <div className="grid grid-cols-3 gap-3">
              {(selectedImages.length > 0 ? selectedImages : current?.images ?? []).slice(0, 3).map((image, index) => (
                <img key={`${image}-${index}`} src={image} alt={`Preview ${index + 1}`} className="aspect-square rounded-2xl object-cover" />
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="min-h-12 rounded-full bg-gradient-to-r from-neon to-neon2 px-5 py-3 font-semibold text-black touch-safe">
              {current ? 'Salvar edição' : 'Adicionar'}
            </button>
            {current ? (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setSelectedImages([]);
                  setSelectedPayments(['pix', 'cartao', 'boleto']);
                  reset();
                }}
                className="min-h-12 rounded-full border border-cyan-400/20 px-5 py-3 font-semibold text-white/75 touch-safe"
              >
                Cancelar
              </button>
            ) : null}
          </div>
        </form>

        <div className="space-y-4">
          <div className="neon-card rounded-[30px] p-6">
            <h3 className="neon-title text-xl font-semibold">Pedidos</h3>
            <div className="mt-4 space-y-3">
              {orders.length === 0 ? <p className="text-sm text-white/55">Sem pedidos ainda.</p> : null}
              {orders.map((order) => (
                <div key={order.id} className="rounded-2xl border border-white/10 p-4 text-sm text-white/70">
                  <div className="flex items-center justify-between">
                    <span>{order.customerName}</span>
                    <span className="text-neon">{order.status}</span>
                  </div>
                  <p className="mt-2">{formatCurrency(order.total)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="neon-card rounded-[30px] p-6">
            <h3 className="neon-title text-xl font-semibold">Produtos cadastrados</h3>
            <div className="mt-4 space-y-3">
              {products.map((product) => (
                <div key={product.id} className="rounded-2xl border border-white/10 p-4 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{product.name}</p>
                      <p className="text-white/55">{formatCurrency(product.price)} · Estoque {product.stock}</p>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-white/60">
                        {product.acceptedPayments.map((method) => (
                          <span key={method} className="rounded-full border border-neon/25 bg-neon/10 px-2 py-1 text-neon">
                            {method}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(product.id);
                          setValue('name', product.name);
                          setValue('slug', product.slug);
                          setValue('brand', product.brand);
                          setValue('category', product.category);
                          setValue('condition', product.condition);
                          setValue('price', product.price);
                          setValue('compareAtPrice', product.compareAtPrice ?? 0);
                          setValue('description', product.description);
                          setValue('screen', product.specs.screen);
                          setValue('processor', product.specs.processor);
                          setValue('camera', product.specs.camera);
                          setValue('battery', product.specs.battery);
                          setValue('ram', product.specs.ram);
                          setValue('os', product.specs.os);
                          setValue('stock', product.stock);
                          setSelectedPayments(product.acceptedPayments);
                          setSelectedImages(product.images);
                        }}
                        className="min-h-12 rounded-full border border-cyan-400/20 px-3 py-2 text-white/80 touch-safe"
                      >
                        Editar
                      </button>
                      <button type="button" onClick={() => removeProduct(product.id)} className="min-h-12 rounded-full border border-red-400/30 px-3 py-2 text-red-300 touch-safe">
                        Remover
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
