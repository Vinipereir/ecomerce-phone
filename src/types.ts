export type ProductCondition = 'novo' | 'seminovo' | 'usado';
export type ProductCategory = 'iPhone' | 'Android' | 'Acessórios' | 'Assistência Técnica';
export type PaymentMethod = 'pix' | 'cartao' | 'boleto';

export type ProductSpecs = {
  screen: string;
  processor: string;
  camera: string;
  battery: string;
  ram: string;
  os: string;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  condition: ProductCondition;
  price: number;
  compareAtPrice?: number;
  description: string;
  features: string[];
  colors: string[];
  storageOptions: string[];
  images: string[];
  specs: ProductSpecs;
  stock: number;
  acceptedPayments: PaymentMethod[];
  featured?: boolean;
  discountBadge?: string;
  rating: number;
  reviewCount: number;
  createdAt: string;
};

export type CartItem = {
  id: string;
  productId: string;
  productSlug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  selectedColor: string;
  selectedStorage: string;
};

export type CheckoutAddress = {
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  complement?: string;
};

export type UserRole = 'customer' | 'admin';

export type AppUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
};

export type SessionRecord = {
  token: string;
  userId: string;
  expiresAt: number;
};

export type OrderStatus = 'Novo' | 'Em andamento' | 'Concluido';

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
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

export type ContactSubmission = {
  name: string;
  phone: string;
  model: string;
  problem: string;
};
