🚀 PROMPT COMPLETO PARA GITHUB COPILOT - PLATAFORMA E-COMMERCE MORANGOS GALÍCIA
📋 CONTEXTO DO PROJETO

Você é um desenvolvedor sênior especializado em Next.js, TypeScript e e-commerce. Sua missão é construir uma plataforma completa de e-commerce para venda de morangos semi-hidropônicos na Galícia/A Coruña, Espanha.

Este projeto inclui:

✅ Site institucional + E-commerce

✅ Sistema B2C (consumidor final) e B2B (empresas)

✅ Sistema de assinaturas recorrentes

✅ PWA (Progressive Web App)

✅ Painel administrativo completo

✅ Multi-idioma (Espanhol, Galego, Inglês)

✅ Integração com Stripe (pagamentos)

✅ Sistema de entregas por zonas

✅ Programa de fidelidade

✅ Blog de receitas

IMPORTANTE: Você deve seguir EXATAMENTE a documentação fornecida no arquivo de texto. Não pule etapas, não simplifique funcionalidades. Implemente tudo conforme especificado.

🎯 OBJETIVO PRINCIPAL

Construir uma aplicação production-ready seguindo as melhores práticas de desenvolvimento, com código limpo, bem documentado, escalável e performático.

📚 DOCUMENTAÇÃO DE REFERÊNCIA

Você tem acesso a um arquivo de documentação completo que contém:

Stack tecnológica detalhada

Estrutura do banco de dados (schema completo)

Todas as funcionalidades e requisitos

Especificações de design e UX

Integrações necessárias

Conformidade legal (RGPD, LSSI)

Estrutura de pastas sugerida

LEIA TODA A DOCUMENTAÇÃO ANTES DE COMEÇAR A CODIFICAR.

🛠️ STACK TECNOLÓGICA (OBRIGATÓRIA)
Frontend:

Next.js 15 (App Router) + TypeScript

Tailwind CSS + shadcn/ui

Zustand (estado global)

React Hook Form + Zod (formulários e validação)

next-intl (internacionalização)

Framer Motion (animações)

Backend:

Next.js API Routes

Prisma ORM

Zod (validação)

Banco de Dados:

PostgreSQL (via Supabase)

Supabase Auth (autenticação)

Supabase Storage (imagens)

Pagamentos:
Stripe (cartões, Bizum, SEPA)
Hospedagem:
Vercel
Outros:

Resend (emails)

PWA (next-pwa)

Firebase Cloud Messaging (push notifications)

📝 INSTRUÇÕES PASSO A PASSO
FASE 0: PREPARAÇÃO E SETUP INICIAL
Passo 0.1: Ler Documentação Completa
AÇÃO: Antes de escrever qualquer código, leia TODO o arquivo de documentação fornecido.
OBJETIVO: Entender completamente o escopo, funcionalidades e requisitos do projeto.
TEMPO ESTIMADO: 30-45 minutos

Passo 0.2: Criar Repositório Git
# Inicializar repositório
git init
git branch -M main

# Criar .gitignore
# Adicionar: node_modules/, .env.local, .next/, .vercel/, etc.

Passo 0.3: Configurar Contas Necessárias
CRIAR CONTAS EM:
1. Supabase (https://supabase.com) - Banco de dados
2. Stripe (https://stripe.com) - Pagamentos
3. Vercel (https://vercel.com) - Hospedagem
4. Resend (https://resend.com) - Emails
5. Firebase (https://firebase.google.com) - Push notifications

ANOTAR TODAS AS CHAVES DE API

FASE 1: SETUP DO PROJETO (DIA 1)
Passo 1.1: Criar Projeto Next.js
npx create-next-app@latest fresas-galicia --typescript --tailwind --app --eslint
cd fresas-galicia


Configurações durante instalação:

✅ TypeScript: Yes

✅ ESLint: Yes

✅ Tailwind CSS: Yes

✅ src/ directory: No

✅ App Router: Yes

✅ Import alias: Yes (@/*)

Passo 1.2: Instalar Dependências Principais
# UI e Componentes
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select @radix-ui/react-toast @radix-ui/react-tabs @radix-ui/react-accordion
npm install class-variance-authority clsx tailwind-merge
npm install lucide-react

# Formulários e Validação
npm install react-hook-form zod @hookform/resolvers

# Estado Global
npm install zustand

# Internacionalização
npm install next-intl

# Animações
npm install framer-motion

# Datas
npm install date-fns

# Banco de Dados
npm install @prisma/client
npm install -D prisma

# Supabase
npm install @supabase/supabase-js @supabase/ssr

# Stripe
npm install stripe @stripe/stripe-js

# Email
npm install resend

# PWA
npm install next-pwa

# Utilitários
npm install axios
npm install react-hot-toast

# Carrossel
npm install swiper

# Dev Dependencies
npm install -D @types/node @types/react @types/react-dom

Passo 1.3: Configurar shadcn/ui
npx shadcn-ui@latest init


Configurações:

Style: Default

Base color: Slate

CSS variables: Yes

Instalar componentes shadcn/ui:

npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add select
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add accordion
npx shadcn-ui@latest add table
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add skeleton

Passo 1.4: Configurar Tailwind CSS
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#dc2626", // Vermelho morango
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#16a34a", // Verde folhas
          foreground: "#ffffff",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
}

Passo 1.5: Criar Estrutura de Pastas
# Criar estrutura conforme documentação
mkdir -p app/[locale]/{auth,shop,account,b2b,admin,blog,sobre,contacto}
mkdir -p app/api/{auth,products,orders,subscriptions,payments,webhooks}
mkdir -p components/{ui,layout,products,cart,checkout,admin}
mkdir -p lib
mkdir -p hooks
mkdir -p store
mkdir -p types
mkdir -p prisma
mkdir -p public/{icons,images}
mkdir -p messages

Passo 1.6: Configurar Variáveis de Ambiente
# Criar arquivo .env.local
touch .env.local


Adicionar ao .env.local:

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="FresasGalicia"

# Supabase (preencher após criar projeto)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Database (preencher após configurar Supabase)
DATABASE_URL=

# Stripe (preencher após criar conta)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Email (preencher após criar conta Resend)
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# Analytics
NEXT_PUBLIC_GA_ID=

# Firebase (preencher após configurar)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

FASE 2: CONFIGURAR BANCO DE DADOS (DIA 1-2)
Passo 2.1: Criar Projeto no Supabase
1. Acessar https://supabase.com
2. Criar novo projeto
3. Escolher região (Europe West - London ou Frankfurt)
4. Anotar Database Password
5. Aguardar provisionamento (~2 minutos)
6. Copiar Project URL e anon/public key
7. Adicionar ao .env.local

Passo 2.2: Inicializar Prisma
npx prisma init

Passo 2.3: Configurar Prisma Schema
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// COPIAR TODO O SCHEMA DA DOCUMENTAÇÃO AQUI
// Incluir TODAS as 18 tabelas especificadas:
// 1. users
// 2. user_profiles
// 3. addresses
// 4. products
// 5. orders
// 6. order_items
// 7. subscriptions
// 8. subscription_items
// 9. payments
// 10. invoices
// 11. delivery_zones
// 12. blog_posts
// 13. reviews
// 14. loyalty_points
// 15. loyalty_transactions
// 16. coupons
// 17. notifications
// 18. settings

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String?   @map("password_hash")
  fullName      String    @map("full_name")
  phone         String?
  userType      UserType  @default(B2C) @map("user_type")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")

  profile       UserProfile?
  addresses     Address[]
  orders        Order[]
  subscriptions Subscription[]
  reviews       Review[]
  loyaltyPoints LoyaltyPoints?
  notifications Notification[]

  @@map("users")
}

enum UserType {
  B2C
  B2B
}

model UserProfile {
  id                String   @id @default(uuid())
  userId            String   @unique @map("user_id")
  dniNie            String?  @map("dni_nie")
  cif               String?
  razonSocial       String?  @map("razon_social")
  fiscalAddress     String?  @map("fiscal_address")
  preferredLanguage String   @default("es") @map("preferred_language")
  marketingConsent  Boolean  @default(false) @map("marketing_consent")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("user_profiles")
}

model Address {
  id          String      @id @default(uuid())
  userId      String      @map("user_id")
  addressType AddressType @map("address_type")
  street      String
  number      String
  floorDoor   String?     @map("floor_door")
  postalCode  String      @map("postal_code")
  city        String
  province    String
  country     String      @default("ES")
  isDefault   Boolean     @default(false) @map("is_default")

  user            User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  shippingOrders  Order[] @relation("ShippingAddress")

  @@map("addresses")
}

enum AddressType {
  shipping
  billing
}

model Product {
  id            String   @id @default(uuid())
  sku           String   @unique
  nameEs        String   @map("name_es")
  nameGl        String   @map("name_gl")
  nameEn        String   @map("name_en")
  descriptionEs String   @map("description_es") @db.Text
  descriptionGl String   @map("description_gl") @db.Text
  descriptionEn String   @map("description_en") @db.Text
  category      ProductCategory
  priceB2C      Decimal  @map("price_b2c") @db.Decimal(10, 2)
  priceB2B      Decimal  @map("price_b2b") @db.Decimal(10, 2)
  unit          ProductUnit
  stockQuantity Int      @map("stock_quantity")
  isActive      Boolean  @default(true) @map("is_active")
  imageUrls     String[] @map("image_urls")
  createdAt     DateTime @default(now()) @map("created_at")
  updatedAt     DateTime @updatedAt @map("updated_at")

  orderItems         OrderItem[]
  subscriptionItems  SubscriptionItem[]
  reviews            Review[]

  @@map("products")
}

enum ProductCategory {
  fresh
  frozen
  jam
  other
}

enum ProductUnit {
  unit_250g @map("250g")
  unit_500g @map("500g")
  unit_1kg  @map("1kg")
  unit_2kg  @map("2kg")
}

model Order {
  id                String        @id @default(uuid())
  orderNumber       String        @unique @map("order_number")
  userId            String        @map("user_id")
  orderType         OrderType     @map("order_type")
  status            OrderStatus   @default(pending)
  subtotal          Decimal       @db.Decimal(10, 2)
  shippingCost      Decimal       @map("shipping_cost") @db.Decimal(10, 2)
  total             Decimal       @db.Decimal(10, 2)
  paymentStatus     PaymentStatus @default(pending) @map("payment_status")
  paymentMethod     PaymentMethod @map("payment_method")
  shippingAddressId String        @map("shipping_address_id")
  deliveryDate      DateTime?     @map("delivery_date")
  deliveryTimeSlot  TimeSlot?     @map("delivery_time_slot")
  deliveryZone      DeliveryZone  @map("delivery_zone")
  notes             String?       @db.Text
  createdAt         DateTime      @default(now()) @map("created_at")
  updatedAt         DateTime      @updatedAt @map("updated_at")

  user            User        @relation(fields: [userId], references: [id])
  shippingAddress Address     @relation("ShippingAddress", fields: [shippingAddressId], references: [id])
  items           OrderItem[]
  payments        Payment[]
  invoice         Invoice?
  reviews         Review[]

  @@map("orders")
}

enum OrderType {
  one_time
  subscription
}

enum OrderStatus {
  pending
  confirmed
  preparing
  shipped
  delivered
  cancelled
}

enum PaymentStatus {
  pending
  paid
  failed
  refunded
}

enum PaymentMethod {
  card
  bizum
  transfer
  cash_on_delivery
}

enum TimeSlot {
  morning
  afternoon
}

enum DeliveryZone {
  zone1
  zone2
  zone3
  zone4
}

model OrderItem {
  id        String  @id @default(uuid())
  orderId   String  @map("order_id")
  productId String  @map("product_id")
  quantity  Int
  unitPrice Decimal @map("unit_price") @db.Decimal(10, 2)
  subtotal  Decimal @db.Decimal(10, 2)

  order   Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product Product @relation(fields: [productId], references: [id])

  @@map("order_items")
}

model Subscription {
  id                 String               @id @default(uuid())
  userId             String               @map("user_id")
  subscriptionNumber String               @unique @map("subscription_number")
  status             SubscriptionStatus   @default(active)
  frequency          SubscriptionFrequency
  deliveryDay        String               @map("delivery_day")
  deliveryTimeSlot   TimeSlot             @map("delivery_time_slot")
  nextDeliveryDate   DateTime             @map("next_delivery_date")
  startDate          DateTime             @map("start_date")
  endDate            DateTime?            @map("end_date")
  discountPercentage Decimal              @default(0) @map("discount_percentage") @db.Decimal(5, 2)
  createdAt          DateTime             @default(now()) @map("created_at")
  updatedAt          DateTime             @updatedAt @map("updated_at")

  user  User                @relation(fields: [userId], references: [id])
  items SubscriptionItem[]

  @@map("subscriptions")
}

enum SubscriptionStatus {
  active
  paused
  cancelled
}

enum SubscriptionFrequency {
  weekly
  biweekly
  monthly
}

model SubscriptionItem {
  id             String @id @default(uuid())
  subscriptionId String @map("subscription_id")
  productId      String @map("product_id")
  quantity       Int

  subscription Subscription @relation(fields: [subscriptionId], references: [id], onDelete: Cascade)
  product      Product      @relation(fields: [productId], references: [id])

  @@map("subscription_items")
}

model Payment {
  id              String        @id @default(uuid())
  orderId         String        @map("order_id")
  stripePaymentId String?       @map("stripe_payment_id")
  amount          Decimal       @db.Decimal(10, 2)
  currency        String        @default("EUR")
  status          PaymentStatus
  paymentMethod   PaymentMethod @map("payment_method")
  createdAt       DateTime      @default(now()) @map("created_at")

  order Order @relation(fields: [orderId], references: [id])

  @@map("payments")
}

model Invoice {
  id            String        @id @default(uuid())
  invoiceNumber String        @unique @map("invoice_number")
  orderId       String        @unique @map("order_id")
  userId        String        @map("user_id")
  issueDate     DateTime      @map("issue_date")
  dueDate       DateTime      @map("due_date")
  subtotal      Decimal       @db.Decimal(10, 2)
  taxRate       Decimal       @map("tax_rate") @db.Decimal(5, 2)
  taxAmount     Decimal       @map("tax_amount") @db.Decimal(10, 2)
  total         Decimal       @db.Decimal(10, 2)
  pdfUrl        String?       @map("pdf_url")
  status        InvoiceStatus @default(draft)

  order Order @relation(fields: [orderId], references: [id])

  @@map("invoices")
}

enum InvoiceStatus {
  draft
  sent
  paid
}

model DeliveryZone {
  id                     String   @id @default(uuid())
  zoneName               String   @map("zone_name")
  postalCodes            String[] @map("postal_codes")
  deliveryCost           Decimal  @map("delivery_cost") @db.Decimal(10, 2)
  freeShippingThreshold  Decimal  @map("free_shipping_threshold") @db.Decimal(10, 2)
  deliveryDays           String[] @map("delivery_days")
  estimatedDeliveryTime  String   @map("estimated_delivery_time")

  @@map("delivery_zones")
}

model BlogPost {
  id             String   @id @default(uuid())
  titleEs        String   @map("title_es")
  titleGl        String   @map("title_gl")
  titleEn        String   @map("title_en")
  slug           String   @unique
  contentEs      String   @map("content_es") @db.Text
  contentGl      String   @map("content_gl") @db.Text
  contentEn      String   @map("content_en") @db.Text
  featuredImage  String?  @map("featured_image")
  category       BlogCategory
  isPublished    Boolean  @default(false) @map("is_published")
  publishedAt    DateTime? @map("published_at")
  createdAt      DateTime @default(now()) @map("created_at")
  updatedAt      DateTime @updatedAt @map("updated_at")

  @@map("blog_posts")
}

enum BlogCategory {
  recipe
  sustainability
  tips
  news
}

model Review {
  id         String   @id @default(uuid())
  userId     String   @map("user_id")
  productId  String   @map("product_id")
  orderId    String   @map("order_id")
  rating     Int
  comment    String?  @db.Text
  isApproved Boolean  @default(false) @map("is_approved")
  createdAt  DateTime @default(now()) @map("created_at")

  user    User    @relation(fields: [userId], references: [id])
  product Product @relation(fields: [productId], references: [id])
  order   Order   @relation(fields: [orderId], references: [id])

  @@map("reviews")
}

model LoyaltyPoints {
  id           String @id @default(uuid())
  userId       String @unique @map("user_id")
  pointsBalance Int   @default(0) @map("points_balance")
  totalEarned  Int   @default(0) @map("total_earned")
  totalSpent   Int   @default(0) @map("total_spent")

  user         User                  @relation(fields: [userId], references: [id])
  transactions LoyaltyTransaction[]

  @@map("loyalty_points")
}

model LoyaltyTransaction {
  id              String                  @id @default(uuid())
  userId          String                  @map("user_id")
  orderId         String?                 @map("order_id")
  pointsChange    Int                     @map("points_change")
  transactionType LoyaltyTransactionType  @map("transaction_type")
  description     String
  createdAt       DateTime                @default(now()) @map("created_at")

  loyaltyPoints LoyaltyPoints @relation(fields: [userId], references: [userId])

  @@map("loyalty_transactions")
}

enum LoyaltyTransactionType {
  earned
  redeemed
  expired
}

model Coupon {
  id                 String       @id @default(uuid())
  code               String       @unique
  discountType       DiscountType @map("discount_type")
  discountValue      Decimal      @map("discount_value") @db.Decimal(10, 2)
  minPurchaseAmount  Decimal      @default(0) @map("min_purchase_amount") @db.Decimal(10, 2)
  maxUses            Int?         @map("max_uses")
  currentUses        Int          @default(0) @map("current_uses")
  validFrom          DateTime     @map("valid_from")
  validUntil         DateTime     @map("valid_until")
  isActive           Boolean      @default(true) @map("is_active")

  @@map("coupons")
}

enum DiscountType {
  percentage
  fixed
}

model Notification {
  id        String           @id @default(uuid())
  userId    String           @map("user_id")
  type      NotificationType
  title     String
  message   String           @db.Text
  isRead    Boolean          @default(false) @map("is_read")
  createdAt DateTime         @default(now()) @map("created_at")

  user User @relation(fields: [userId], references: [id])

  @@map("notifications")
}

enum NotificationType {
  order_update
  delivery
  promotion
  system
}

model Settings {
  id        String   @id @default(uuid())
  key       String   @unique
  value     Json
  updatedAt DateTime @updatedAt @map("updated_at")

  @@map("settings")
}

Passo 2.4: Executar Migrations
# Gerar migration
npx prisma migrate dev --name init

# Gerar Prisma Client
npx prisma generate

Passo 2.5: Criar Cliente Prisma
// lib/prisma.ts

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

Passo 2.6: Configurar Supabase Client
// lib/supabase/client.ts

import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// lib/supabase/server.ts

import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options })
          } catch (error) {
            // Server Component
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options })
          } catch (error) {
            // Server Component
          }
        },
      },
    }
  )
}

Passo 2.7: Seed do Banco (Dados Iniciais)
// prisma/seed.ts

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Criar zonas de entrega
  await prisma.deliveryZone.createMany({
    data: [
      {
        zoneName: 'A Coruña Cidade',
        postalCodes: ['15001', '15002', '15003', '15004', '15005', '15006', '15007', '15008', '15009', '15010', '15011'],
        deliveryCost: 2.00,
        freeShippingThreshold: 15.00,
        deliveryDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
        estimatedDeliveryTime: '24h',
      },
      {
        zoneName: 'Área Metropolitana',
        postalCodes: ['15100', '15142', '15179', '15189', '15190', '15195'],
        deliveryCost: 3.00,
        freeShippingThreshold: 25.00,
        deliveryDays: ['tuesday', 'thursday', 'saturday'],
        estimatedDeliveryTime: '24-48h',
      },
      {
        zoneName: 'Galícia',
        postalCodes: ['15', '27', '32', '36'],
        deliveryCost: 7.00,
        freeShippingThreshold: 50.00,
        deliveryDays: ['wednesday', 'friday'],
        estimatedDeliveryTime: '48-72h',
      },
    ],
  })

  // Criar produtos iniciais
  await prisma.product.createMany({
    data: [
      {
        sku: 'FRESA-FRESH-250',
        nameEs: 'Fresas Frescas 250g',
        nameGl: 'Amorodos Frescos 250g',
        nameEn: 'Fresh Strawberries 250g',
        descriptionEs: 'Fresas frescas cultivadas de forma semi-hidropónica. Colhidas no dia da entrega.',
        descriptionGl: 'Amorodos frescos cultivados de forma semi-hidropónica. Collidos no día da entrega.',
        descriptionEn: 'Fresh strawberries grown semi-hydroponically. Harvested on delivery day.',
        category: 'fresh',
        priceB2C: 4.00,
        priceB2B: 3.20,
        unit: 'unit_250g',
        stockQuantity: 100,
        imageUrls: ['/images/products/fresas-250g.jpg'],
      },
      {
        sku: 'FRESA-FRESH-500',
        nameEs: 'Fresas Frescas 500g',
        nameGl: 'Amorodos Frescos 500g',
        nameEn: 'Fresh Strawberries 500g',
        descriptionEs: 'Fresas frescas cultivadas de forma semi-hidropónica. Colhidas no dia da entrega.',
        descriptionGl: 'Amorodos frescos cultivados de forma semi-hidropónica. Collidos no día da entrega.',
        descriptionEn: 'Fresh strawberries grown semi-hydroponically. Harvested on delivery day.',
        category: 'fresh',
        priceB2C: 7.50,
        priceB2B: 6.00,
        unit: 'unit_500g',
        stockQuantity: 150,
        imageUrls: ['/images/products/fresas-500g.jpg'],
      },
      {
        sku: 'FRESA-FRESH-1KG',
        nameEs: 'Fresas Frescas 1kg',
        nameGl: 'Amorodos Frescos 1kg',
        nameEn: 'Fresh Strawberries 1kg',
        descriptionEs: 'Fresas frescas cultivadas de forma semi-hidropónica. Colhidas no dia da entrega.',
        descriptionGl: 'Amorodos frescos cultivados de forma semi-hidropónica. Collidos no día da entrega.',
        descriptionEn: 'Fresh strawberries grown semi-hydroponically. Harvested on delivery day.',
        category: 'fresh',
        priceB2C: 14.00,
        priceB2B: 11.20,
        unit: 'unit_1kg',
        stockQuantity: 80,
        imageUrls: ['/images/products/fresas-1kg.jpg'],
      },
      {
        sku: 'FRESA-FROZEN-500',
        nameEs: 'Fresas Congeladas 500g',
        nameGl: 'Amorodos Conxelados 500g',
        nameEn: 'Frozen Strawberries 500g',
        descriptionEs: 'Fresas congeladas ideales para batidos y postres.',
        descriptionGl: 'Amorodos conxelados ideais para batidos e sobremesas.',
        descriptionEn: 'Frozen strawberries ideal for smoothies and desserts.',
        category: 'frozen',
        priceB2C: 5.50,
        priceB2B: 4.40,
        unit: 'unit_500g',
        stockQuantity: 200,
        imageUrls: ['/images/products/fresas-frozen-500g.jpg'],
      },
      {
        sku: 'MERMELADA-250',
        nameEs: 'Mermelada de Fresa Artesanal 250g',
        nameGl: 'Marmelada de Amorodo Artesanal 250g',
        nameEn: 'Artisan Strawberry Jam 250g',
        descriptionEs: 'Mermelada artesanal hecha con nuestras fresas frescas. Sin conservantes.',
        descriptionGl: 'Marmelada artesanal feita coas nosas amorodos frescos. Sen conservantes.',
        descriptionEn: 'Artisan jam made with our fresh strawberries. No preservatives.',
        category: 'jam',
        priceB2C: 5.00,
        priceB2B: 4.00,
        unit: 'unit_250g',
        stockQuantity: 120,
        imageUrls: ['/images/products/mermelada-250g.jpg'],
      },
    ],
  })

  console.log('✅ Seed concluído com sucesso!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


Executar seed:

# Adicionar ao package.json
"prisma": {
  "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
}

# Instalar ts-node
npm install -D ts-node

# Executar seed
npx prisma db seed

FASE 3: CONFIGURAR AUTENTICAÇÃO (DIA 2-3)
Passo 3.1: Configurar Supabase Auth
1. Acessar Supabase Dashboard
2. Ir em Authentication > Providers
3. Habilitar:
   - Email (já habilitado)
   - Google OAuth
   - Facebook OAuth (opcional)
4. Configurar URLs:
   - Site URL: http://localhost:3000
   - Redirect URLs: http://localhost:3000/auth/callback

Passo 3.2: Criar Middleware de Autenticação
// middleware.ts

import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Proteger rotas de conta
  if (request.nextUrl.pathname.startsWith('/account') && !user) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // Proteger rotas admin
  if (request.nextUrl.pathname.startsWith('/admin') && !user) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // Proteger rotas B2B
  if (request.nextUrl.pathname.startsWith('/b2b') && !user) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}

Passo 3.3: Criar Páginas de Autenticação

Login:

// app/[locale]/auth/login/page.tsx

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'react-hot-toast'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      toast.success('Login realizado com sucesso!')
      router.push('/account')
      router.refresh()
    } catch (error: any) {
      toast.error(error.message || 'Erro ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) throw error
    } catch (error: any) {
      toast.error(error.message || 'Erro ao fazer login com Google')
    }
  }

  return (
    <div className="container flex items-center justify-center min-h-screen py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Iniciar Sesión</CardTitle>
          <CardDescription>
            Ingresa a tu cuenta para continuar
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Link
              href="/auth/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Cargando...' : 'Iniciar Sesión'}
            </Button>
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  O continuar con
                </span>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleGoogleLogin}
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              ¿No tienes cuenta?{' '}
              <Link href="/auth/register" className="text-primary hover:underline">
                Regístrate
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}


Registro:

// app/[locale]/auth/register/page.tsx

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { prisma } from '@/lib/prisma'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'react-hot-toast'
import Link from 'next/link'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    userType: 'B2C',
    marketingConsent: false,
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Validações
    if (formData.password !== formData.confirmPassword) {
      toast.error('Las contraseñas no coinciden')
      setLoading(false)
      return
    }

    if (formData.password.length < 8) {
      toast.error('La contraseña debe tener al menos 8 caracteres')
      setLoading(false)
      return
    }

    try {
      // Criar usuário no Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName,
            phone: formData.phone,
            user_type: formData.userType,
          },
        },
      })

      if (authError) throw authError

      // Criar perfil no banco via API
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: authData.user?.id,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          userType: formData.userType,
          marketingConsent: formData.marketingConsent,
        }),
      })

      if (!response.ok) throw new Error('Error al crear perfil')

      toast.success('¡Cuenta creada! Verifica tu email.')
      router.push('/auth/verify-email')
    } catch (error: any) {
      toast.error(error.message || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container flex items-center justify-center min-h-screen py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Crear Cuenta</CardTitle>
          <CardDescription>
            Regístrate para empezar a comprar
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleRegister}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Nombre Completo</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userType">Tipo de Cuenta</Label>
              <Select
                value={formData.userType}
                onValueChange={(value) => setFormData({ ...formData, userType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="B2C">Particular</SelectItem>
                  <SelectItem value="B2B">Empresa</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="marketing"
                checked={formData.marketingConsent}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, marketingConsent: checked as boolean })
                }
              />
              <Label htmlFor="marketing" className="text-sm">
                Acepto recibir ofertas y novedades por email
              </Label>
            </div>
            <p className="text-xs text-muted-foreground">
              Al registrarte, aceptas nuestros{' '}
              <Link href="/terminos" className="text-primary hover:underline">
                Términos y Condiciones
              </Link>{' '}
              y{' '}
              <Link href="/privacidad" className="text-primary hover:underline">
                Política de Privacidad
              </Link>
            </p>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              ¿Ya tienes cuenta?{' '}
              <Link href="/auth/login" className="text-primary hover:underline">
                Inicia sesión
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}


API de Registro:

// app/api/auth/register/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, fullName, email, phone, userType, marketingConsent } = body

    // Criar usuário no banco
    const user = await prisma.user.create({
      data: {
        id: userId,
        email,
        fullName,
        phone,
        userType,
        profile: {
          create: {
            preferredLanguage: 'es',
            marketingConsent,
          },
        },
        loyaltyPoints: {
          create: {
            pointsBalance: 100, // Bônus de cadastro
            totalEarned: 100,
          },
        },
      },
    })

    // Criar transação de pontos
    await prisma.loyaltyTransaction.create({
      data: {
        userId: user.id,
        pointsChange: 100,
        transactionType: 'earned',
        description: 'Bono de bienvenida',
      },
    })

    return NextResponse.json({ success: true, user })
  } catch (error: any) {
    console.error('Error en registro:', error)
    return NextResponse.json(
      { error: error.message || 'Error al crear usuario' },
      { status: 500 }
    )
  }
}


Callback OAuth:

// app/auth/callback/route.ts

import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  if (code) {
    const supabase = await createClient()
    await supabase.auth.exchangeCodeForSession(code)
  }

  return NextResponse.redirect(requestUrl.origin)
}

FASE 4: CRIAR LAYOUT E COMPONENTES BASE (DIA 3-4)
Passo 4.1: Configurar Internacionalização

Configuração next-intl:

// i18n.ts

import { getRequestConfig } from 'next-intl/server'

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`./messages/${locale}.json`)).default,
}))


Criar arquivos de tradução:

// messages/es.json
{
  "common": {
    "home": "Inicio",
    "products": "Productos",
    "about": "Sobre Nosotros",
    "contact": "Contacto",
    "blog": "Blog",
    "login": "Iniciar Sesión",
    "register": "Registrarse",
    "cart": "Carrito",
    "account": "Mi Cuenta",
    "logout": "Cerrar Sesión"
  },
  "products": {
    "title": "Nuestros Productos",
    "addToCart": "Añadir al Carrito",
    "outOfStock": "Agotado",
    "from": "Desde"
  }
}

// messages/gl.json
{
  "common": {
    "home": "Inicio",
    "products": "Produtos",
    "about": "Sobre Nós",
    "contact": "Contacto",
    "blog": "Blog",
    "login": "Iniciar Sesión",
    "register": "Rexistrarse",
    "cart": "Carro",
    "account": "A Miña Conta",
    "logout": "Pechar Sesión"
  },
  "products": {
    "title": "Os Nosos Produtos",
    "addToCart": "Engadir ao Carro",
    "outOfStock": "Esgotado",
    "from": "Desde"
  }
}

// messages/en.json
{
  "common": {
    "home": "Home",
    "products": "Products",
    "about": "About Us",
    "contact": "Contact",
    "blog": "Blog",
    "login": "Login",
    "register": "Register",
    "cart": "Cart",
    "account": "My Account",
    "logout": "Logout"
  },
  "products": {
    "title": "Our Products",
    "addToCart": "Add to Cart",
    "outOfStock": "Out of Stock",
    "from": "From"
  }
}


Configurar Next.js para i18n:

// next.config.js

const withNextIntl = require('next-intl/plugin')()

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['your-supabase-project.supabase.co'],
  },
}

module.exports = withNextIntl(nextConfig)


Middleware para i18n:

// middleware.ts (atualizar)

import createMiddleware from 'next-intl/middleware'

export default createMiddleware({
  locales: ['es', 'gl', 'en'],
  defaultLocale: 'es',
})

export const config = {
  matcher: ['/', '/(es|gl|en)/:path*'],
}

Passo 4.2: Criar Header
// components/layout/header.tsx

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { ShoppingCart, User, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import LanguageSwitcher from './language-switcher'

export default function Header() {
  const t = useTranslations('common')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartItemsCount = useCartStore((state) => state.items.length)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-primary">🍓</span>
          <span className="font-bold text-xl">FresasGalicia</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            {t('home')}
          </Link>
          <Link href="/productos" className="text-sm font-medium hove
