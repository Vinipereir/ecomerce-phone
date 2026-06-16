import type { AppUser, Order, PaymentMethod, Product } from '../types';

export const whatsappNumber = '5511999999999';

export const socialLinks = {
  instagram: 'https://instagram.com/ntcell',
  tiktok: 'https://tiktok.com/@ntcell',
  whatsapp: `https://wa.me/${whatsappNumber}`,
};

export const paymentMethods: Array<{
  id: PaymentMethod;
  label: string;
  description: string;
  accent: string;
}> = [
  { id: 'pix', label: 'PIX', description: '5% de desconto', accent: 'from-cyan-400 to-emerald-400' },
  { id: 'cartao', label: 'Cartão', description: 'Até 12x sem juros', accent: 'from-blue-400 to-cyan-400' },
  { id: 'boleto', label: 'Boleto', description: 'Pagamento simulado', accent: 'from-slate-300 to-slate-500' },
];

export const serviceSteps = ['Entre em contato', 'Traga o aparelho', 'Receba o orçamento', 'Retire consertado'];

export const serviceTable = [
  { service: 'Troca de tela iPhone', price: 'A partir de R$ 349', deadline: '2 a 6 horas' },
  { service: 'Troca de bateria', price: 'A partir de R$ 199', deadline: '1 a 3 horas' },
  { service: 'Conector de carga', price: 'A partir de R$ 159', deadline: '2 a 4 horas' },
  { service: 'Câmera traseira', price: 'Sob consulta', deadline: '1 a 2 dias' },
  { service: 'Limpeza interna', price: 'A partir de R$ 89', deadline: '1 hora' },
];

export const reviewSeed = [
  {
    id: 'r1',
    author: 'Marina S.',
    rating: 5,
    comment: 'Atendimento rápido, visual incrível e o iPhone chegou perfeito.',
    date: '2026-05-22',
  },
  {
    id: 'r2',
    author: 'Lucas P.',
    rating: 5,
    comment: 'A assistência foi impecável. Orçamento claro e entrega no prazo.',
    date: '2026-05-10',
  },
  {
    id: 'r3',
    author: 'Amanda R.',
    rating: 4,
    comment: 'Site moderno, navegação leve no celular e compra sem complicação.',
    date: '2026-04-28',
  },
];

const paymentSet: PaymentMethod[] = ['pix', 'cartao', 'boleto'];

export const productsSeed: Product[] = [
  {
    id: 'p1',
    slug: 'iphone-15-pro-256gb-titanio-natural',
    name: 'iPhone 15 Pro 256GB Titânio Natural',
    brand: 'Apple',
    category: 'iPhone',
    condition: 'novo',
    price: 10999,
    compareAtPrice: 11999,
    description:
      'Modelo premium com acabamento em titânio, performance brutal e sistema de câmera pensado para conteúdo profissional.',
    features: ['Tela Super Retina XDR', 'Titânio leve e resistente', 'Câmera Pro com zoom óptico'],
    colors: ['Titânio Natural', 'Titânio Azul', 'Preto'],
    storageOptions: ['128GB', '256GB', '512GB'],
    images: [
      'https://source.unsplash.com/800x600/?iphone+15&sig=1',
      'https://source.unsplash.com/800x600/?iphone+15&sig=2',
      'https://source.unsplash.com/800x600/?iphone+15&sig=3',
    ],
    specs: {
      screen: '6,1" Super Retina XDR',
      processor: 'A17 Pro',
      camera: '48MP principal + ultra-angular',
      battery: 'Até 23h de reprodução de vídeo',
      ram: '8GB',
      os: 'iOS 18',
    },
    stock: 12,
    acceptedPayments: paymentSet,
    featured: true,
    discountBadge: '-8%',
    rating: 5,
    reviewCount: 128,
    createdAt: '2026-05-12',
  },
  {
    id: 'p2',
    slug: 'iphone-14-pro-128gb-seminovo',
    name: 'iPhone 14 Pro 128GB Seminovo',
    brand: 'Apple',
    category: 'iPhone',
    condition: 'seminovo',
    price: 6899,
    compareAtPrice: 7599,
    description:
      'Seminovo premium revisado, ideal para quem quer tela Pro, câmeras avançadas e excelente custo-benefício.',
    features: ['Bateria revisada', 'Garantia da loja', 'Estrutura sem detalhes aparentes'],
    colors: ['Roxo Profundo', 'Titânio Prata', 'Preto'],
    storageOptions: ['128GB', '256GB'],
    images: [
      'https://source.unsplash.com/800x600/?iphone+14&sig=1',
      'https://source.unsplash.com/800x600/?iphone+14&sig=2',
      'https://source.unsplash.com/800x600/?iphone+14&sig=3',
    ],
    specs: {
      screen: '6,1" Super Retina XDR ProMotion',
      processor: 'A16 Bionic',
      camera: '48MP principal com modo cinema',
      battery: 'Até 20h de reprodução de vídeo',
      ram: '6GB',
      os: 'iOS 18',
    },
    stock: 8,
    acceptedPayments: paymentSet,
    featured: true,
    discountBadge: '-10%',
    rating: 5,
    reviewCount: 84,
    createdAt: '2026-05-03',
  },
  {
    id: 'p3',
    slug: 'iphone-13-128gb-usado',
    name: 'iPhone 13 128GB Usado',
    brand: 'Apple',
    category: 'iPhone',
    condition: 'usado',
    price: 3899,
    compareAtPrice: 4399,
    description:
      'Clássico estável para uso diário, redes sociais e fotografia, com revisão técnica e ótimo acabamento geral.',
    features: ['Chip A15', 'Câmera dupla de alto nível', 'Excelente para uso diário'],
    colors: ['Midnight', 'Azul', 'Starlight'],
    storageOptions: ['128GB', '256GB', '512GB'],
    images: [
      'https://source.unsplash.com/800x600/?iphone+13&sig=1',
      'https://source.unsplash.com/800x600/?iphone+13&sig=2',
      'https://source.unsplash.com/800x600/?iphone+13&sig=3',
    ],
    specs: {
      screen: '6,1" Super Retina XDR',
      processor: 'A15 Bionic',
      camera: 'Dual camera 12MP',
      battery: 'Até 19h de reprodução de vídeo',
      ram: '4GB',
      os: 'iOS 17',
    },
    stock: 5,
    acceptedPayments: paymentSet,
    discountBadge: '-12%',
    rating: 4.9,
    reviewCount: 53,
    createdAt: '2026-04-21',
  },
  {
    id: 'p4',
    slug: 'airpods-pro-2',
    name: 'AirPods Pro 2',
    brand: 'Apple',
    category: 'Acessórios',
    condition: 'novo',
    price: 1699,
    description: 'Som imersivo, cancelamento de ruído e encaixe premium para o ecossistema Apple.',
    features: ['Cancelamento ativo', 'USB-C', 'Áudio espacial'],
    colors: ['Branco'],
    storageOptions: ['Padrão'],
    images: [
      'https://source.unsplash.com/800x600/?airpods&sig=1',
      'https://source.unsplash.com/800x600/?airpods&sig=2',
      'https://source.unsplash.com/800x600/?airpods&sig=3',
    ],
    specs: {
      screen: 'N/A',
      processor: 'Chip H2',
      camera: 'N/A',
      battery: 'Até 30h com estojo',
      ram: 'N/A',
      os: 'Compatível com iOS',
    },
    stock: 20,
    acceptedPayments: paymentSet,
    featured: true,
    discountBadge: 'Novo',
    rating: 4.8,
    reviewCount: 61,
    createdAt: '2026-05-08',
  },
  {
    id: 'p5',
    slug: 'galaxy-s24-ultra-256gb',
    name: 'Galaxy S24 Ultra 256GB',
    brand: 'Samsung',
    category: 'Android',
    condition: 'novo',
    price: 8799,
    compareAtPrice: 9499,
    description:
      'Android premium com tela enorme, câmeras avançadas e muito desempenho para produtividade e jogos.',
    features: ['S Pen', 'Câmera de 200MP', 'Tela Dynamic AMOLED'],
    colors: ['Titânio Cinza', 'Preto'],
    storageOptions: ['256GB', '512GB'],
    images: [
      'https://source.unsplash.com/800x600/?android+phone&sig=1',
      'https://source.unsplash.com/800x600/?android+phone&sig=2',
      'https://source.unsplash.com/800x600/?android+phone&sig=3',
    ],
    specs: {
      screen: '6,8" Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      camera: '200MP + zoom espacial',
      battery: '5000 mAh',
      ram: '12GB',
      os: 'Android 15',
    },
    stock: 10,
    acceptedPayments: paymentSet,
    discountBadge: '-7%',
    rating: 4.7,
    reviewCount: 45,
    createdAt: '2026-05-11',
  },
  {
    id: 'p6',
    slug: 'assistencia-display-iphone',
    name: 'Assistência Display iPhone',
    brand: 'NT CELL',
    category: 'Assistência Técnica',
    condition: 'novo',
    price: 349,
    description: 'Serviço técnico para troca de display com teste, limpeza e garantia de execução.',
    features: ['Diagnóstico rápido', 'Peças selecionadas', 'Garantia da assistência'],
    colors: ['N/A'],
    storageOptions: ['N/A'],
    images: [
      'https://source.unsplash.com/800x600/?phone+repair&sig=1',
      'https://source.unsplash.com/800x600/?phone+repair&sig=2',
      'https://source.unsplash.com/800x600/?phone+repair&sig=3',
    ],
    specs: {
      screen: 'Diagnóstico técnico',
      processor: 'N/A',
      camera: 'N/A',
      battery: 'N/A',
      ram: 'N/A',
      os: 'N/A',
    },
    stock: 99,
    acceptedPayments: paymentSet,
    featured: false,
    discountBadge: 'Serviço',
    rating: 5,
    reviewCount: 22,
    createdAt: '2026-05-15',
  },
];

export const usersSeed: AppUser[] = [];

export const ordersSeed: Order[] = [];
