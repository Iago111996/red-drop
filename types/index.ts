// ========================
// TIPOS DE PRODUTO
// ========================

export interface Product {
  id: string;
  sku: string;
  nameEs: string;
  nameGl: string;
  nameEn: string;
  slug: string;
  descriptionEs: string;
  descriptionGl: string;
  descriptionEn: string;
  category: ProductCategory;
  priceB2C: number;
  priceB2B: number;
  comparePrice?: number;
  unit: ProductUnit;
  weight?: number;
  stockQuantity: number;
  isActive: boolean;
  isFeatured: boolean;
  imageUrls: string[];
  nutritionInfo?: NutritionInfo;
  averageRating?: number;
  reviewCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory = "fresh" | "frozen" | "jam" | "pack" | "other";
export type ProductUnit = "250g" | "500g" | "1kg" | "2kg" | "unit";

export interface NutritionInfo {
  calories?: number;
  carbs?: number;
  sugar?: number;
  fiber?: number;
  protein?: number;
  fat?: number;
  vitaminC?: number;
}

// ========================
// TIPOS DE USUÁRIO
// ========================

export interface User {
  id: string;
  email: string;
  fullName: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  phone?: string;
  userType: UserType;
  type?: UserType;
  isActive: boolean;
  isVerified?: boolean;
  profile?: UserProfile;
  createdAt: Date;
  updatedAt: Date;
}

export type UserType = "B2C" | "B2B" | "ADMIN";

export interface UserProfile {
  id: string;
  userId: string;
  dniNie?: string;
  cif?: string;
  razonSocial?: string;
  fiscalAddress?: string;
  businessType?: string;
  preferredLanguage: string;
  marketingConsent: boolean;
}

export interface Address {
  id: string;
  userId: string;
  addressType: "shipping" | "billing";
  name?: string;
  street: string;
  number: string;
  floorDoor?: string;
  postalCode: string;
  city: string;
  province: string;
  country: string;
  isDefault: boolean;
}

// ========================
// TIPOS DE CARRINHO
// ========================

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  couponCode?: string;
}

// ========================
// TIPOS DE PEDIDO
// ========================

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  guestEmail?: string;
  guestPhone?: string;
  orderType: OrderType;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: Address;
  deliveryDate?: Date;
  deliveryTimeSlot?: TimeSlot;
  deliveryZone: string;
  couponId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type OrderType = "one_time" | "subscription";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type PaymentMethod = "card" | "bizum" | "transfer" | "cash_on_delivery";
export type TimeSlot = "morning" | "afternoon";

export interface OrderItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

// ========================
// TIPOS DE ASSINATURA
// ========================

export interface Subscription {
  id: string;
  userId: string;
  subscriptionNumber: string;
  status: SubscriptionStatus;
  frequency: SubscriptionFrequency;
  deliveryDay: string;
  deliveryTimeSlot: TimeSlot;
  addressId: string;
  nextDeliveryDate: Date;
  startDate: Date;
  endDate?: Date;
  pausedAt?: Date;
  discountPercentage: number;
  items: SubscriptionItem[];
  createdAt: Date;
  updatedAt: Date;
}

export type SubscriptionStatus = "active" | "paused" | "cancelled";
export type SubscriptionFrequency = "weekly" | "biweekly" | "monthly";

export interface SubscriptionItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
}

// ========================
// TIPOS DE ZONA DE ENTREGA
// ========================

export interface DeliveryZone {
  id: string;
  zoneName: string;
  zoneCode: string;
  postalCodes: string[];
  deliveryCost: number;
  freeShippingThreshold: number;
  deliveryDays: string[];
  estimatedDeliveryTime: string;
  allowsFreshProducts: boolean;
  isActive: boolean;
}

// ========================
// TIPOS DE BLOG
// ========================

export interface BlogPost {
  id: string;
  titleEs: string;
  titleGl: string;
  titleEn: string;
  slug: string;
  excerptEs?: string;
  excerptGl?: string;
  excerptEn?: string;
  contentEs: string;
  contentGl: string;
  contentEn: string;
  featuredImage?: string;
  category: BlogCategory;
  author?: string;
  readingTime?: number;
  isPublished: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type BlogCategory = "recipe" | "sustainability" | "tips" | "news";

// ========================
// TIPOS DE AVALIAÇÃO
// ========================

export interface Review {
  id: string;
  userId: string;
  user?: User;
  productId: string;
  orderId: string;
  rating: number;
  title?: string;
  comment?: string;
  images: string[];
  isApproved: boolean;
  response?: string;
  createdAt: Date;
}

// ========================
// TIPOS DE FIDELIDADE
// ========================

export interface LoyaltyPoints {
  id: string;
  userId: string;
  pointsBalance: number;
  totalEarned: number;
  totalSpent: number;
  tier: LoyaltyTier;
}

export type LoyaltyTier = "BRONZE" | "SILVER" | "GOLD";

export interface LoyaltyTransaction {
  id: string;
  userId: string;
  orderId?: string;
  pointsChange: number;
  transactionType: LoyaltyTransactionType;
  description: string;
  createdAt: Date;
}

export type LoyaltyTransactionType =
  | "earned"
  | "redeemed"
  | "expired"
  | "bonus";

// ========================
// TIPOS DE CUPOM
// ========================

export interface Coupon {
  id: string;
  code: string;
  name: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  minPurchaseAmount: number;
  maxUses?: number;
  maxUsesPerUser?: number;
  currentUses: number;
  validFrom: Date;
  validUntil: Date;
  applicableCategories: ProductCategory[];
  applicableUserTypes: UserType[];
  isActive: boolean;
}

export type DiscountType = "percentage" | "fixed" | "free_shipping";

// ========================
// TIPOS DE NOTIFICAÇÃO
// ========================

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  isRead: boolean;
  createdAt: Date;
}

export type NotificationType =
  | "order_update"
  | "delivery"
  | "promotion"
  | "subscription"
  | "system";

// ========================
// TIPOS DE API
// ========================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ========================
// TIPOS DE CHECKOUT
// ========================

export interface CheckoutData {
  step: CheckoutStep;
  customer: CustomerData | null;
  address: Address | null;
  delivery: DeliveryData | null;
  payment: PaymentData | null;
}

export type CheckoutStep =
  | "customer"
  | "address"
  | "delivery"
  | "payment"
  | "review"
  | "confirmation";

export interface CustomerData {
  email: string;
  fullName: string;
  phone: string;
  isGuest: boolean;
}

export interface DeliveryData {
  zoneCode: string;
  date: Date;
  timeSlot: TimeSlot;
  cost: number;
}

export interface PaymentData {
  method: PaymentMethod;
  cardLast4?: string;
}

// ========================
// TIPOS DE LOCALE
// ========================

export type Locale = "es" | "gl" | "en";

export interface LocalizedString {
  es: string;
  gl: string;
  en: string;
}
