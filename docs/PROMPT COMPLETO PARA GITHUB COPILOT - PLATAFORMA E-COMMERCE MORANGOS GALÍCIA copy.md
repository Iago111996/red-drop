🍓 PROMPT PARA COPILOT - PARTE 2 (FASES 6-12)

⚠️ IMPORTANTE: Este é o arquivo de continuação. Leia primeiro o arquivo PROMPT_PARA_COPILOT_COMPLETO.md (Fases 0-5).

FASE 6: PÁGINAS PRINCIPAIS
6.1. Criar página inicial (Home)

Criar src/app/[locale]/(main)/page.tsx:

import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'
import { Truck, Leaf, Award, Clock } from 'lucide-react'

export default async function HomePage() {
  // Buscar produtos em destaque
  const featuredProducts = await prisma.product.findMany({
    where: {
      isActive: true,
      isFeatured: true,
    },
    take: 4,
    include: {
      images: {
        orderBy: { order: 'asc' },
        take: 1,
      },
    },
  })

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container mx-auto flex h-full items-center px-4">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-gray-900 md:text-6xl">
              Fresas frescas de Galicia
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Cultivo semi-hidropónico. Sabor auténtico. Entrega en A Coruña y alrededores.
            </p>
            <div className="mt-8 flex gap-4">
              <Link href="/productos">
                <Button size="lg" className="text-lg">
                  Comprar ahora
                </Button>
              </Link>
              <Link href="/suscripciones">
                <Button size="lg" variant="outline" className="text-lg">
                  Ver suscripciones
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <Leaf className="h-12 w-12 text-secondary-600" />
                <h3 className="mt-4 text-lg font-semibold">Cultivo sostenible</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Sistema semi-hidropónico que ahorra agua y recursos
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <Award className="h-12 w-12 text-primary-600" />
                <h3 className="mt-4 text-lg font-semibold">Calidad premium</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Fresas seleccionadas con el mejor sabor y textura
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <Truck className="h-12 w-12 text-secondary-600" />
                <h3 className="mt-4 text-lg font-semibold">Entrega rápida</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Recibe tus fresas frescas en 24-48h en Galicia
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <Clock className="h-12 w-12 text-primary-600" />
                <h3 className="mt-4 text-lg font-semibold">Suscripciones flexibles</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Recibe fresas semanalmente, quincenalmente o mensualmente
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Nuestros productos</h2>
          <p className="mt-2 text-center text-gray-600">
            Fresas frescas disponibles para compra única o suscripción
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <div className="relative h-48 bg-gray-200">
                  {product.images[0] ? (
                    <Image
                      src={product.images[0].url}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-6xl">
                      🍓
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{product.shortDescription}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-600">
                      €{product.price.toFixed(2)}
                    </span>
                    <Link href={`/productos/${product.slug}`}>
                      <Button size="sm">Ver más</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/productos">
              <Button size="lg" variant="outline">
                Ver todos los productos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">¿Eres restaurante u hotel?</h2>
          <p className="mt-4 text-lg">
            Ofrecemos precios especiales y entregas recurrentes para empresas
          </p>
          <Link href="/contacto">
            <Button size="lg" variant="secondary" className="mt-8">
              Contactar para B2B
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

6.2. Criar página de produtos

Criar src/app/[locale]/(main)/productos/page.tsx:

import { prisma } from '@/lib/prisma'
import { ProductCard } from '@/components/products/ProductCard'

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    include: {
      images: {
        orderBy: { order: 'asc' },
        take: 1,
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold">Nuestros productos</h1>
      <p className="mt-2 text-gray-600">
        Fresas frescas de cultivo semi-hidropónico. Disponibles para compra única o suscripción.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-gray-600">No hay productos disponibles en este momento.</p>
        </div>
      )}
    </div>
  )
}

6.3. Criar componente ProductCard

Criar src/components/products/ProductCard.tsx:

'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { toast } from 'react-hot-toast'
import { ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    shortDescription: string | null
    price: number
    unit: string
    stock: number
    images: { url: string; alt: string | null }[]
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0]?.url,
      unit: product.unit,
    })
    toast.success('Producto añadido al carrito')
  }

  const isOutOfStock = product.stock === 0

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <Link href={`/productos/${product.slug}`}>
        <div className="relative h-64 bg-gray-200">
          {product.images[0] ? (
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt || product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-8xl">🍓</div>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <span className="text-xl font-bold text-white">Agotado</span>
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/productos/${product.slug}`}>
          <h3 className="font-semibold hover:text-primary-600">{product.name}</h3>
        </Link>
        <p className="mt-1 text-sm text-gray-600">{product.shortDescription}</p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              €{product.price.toFixed(2)}
            </span>
            <span className="ml-1 text-sm text-gray-500">/ {product.unit}</span>
          </div>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Añadir
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

6.4. Criar página de detalhes do produto

Criar src/app/[locale]/(main)/productos/[slug]/page.tsx:

import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/products/ProductDetail'

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await prisma.product.findUnique({
    where: {
      slug: params.slug,
    },
    include: {
      images: {
        orderBy: { order: 'asc' },
      },
    },
  })

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}

6.5. Criar componente ProductDetail

Criar src/components/products/ProductDetail.tsx:

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/cartStore'
import { toast } from 'react-hot-toast'
import { ShoppingCart, Minus, Plus } from 'lucide-react'

interface ProductDetailProps {
  product: {
    id: string
    name: string
    description: string
    price: number
    unit: string
    minQuantity: number
    stock: number
    availableForOneTime: boolean
    availableForSubscription: boolean
    images: { url: string; alt: string | null }[]
  }
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(product.minQuantity)
  const [selectedImage, setSelectedImage] = useState(0)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.images[0]?.url,
      unit: product.unit,
    })
    toast.success(`${quantity} ${product.unit} añadido al carrito`)
  }

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > product.minQuantity) {
      setQuantity(quantity - 1)
    }
  }

  const isOutOfStock = product.stock === 0

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Images */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-200">
            {product.images[selectedImage] ? (
              <Image
                src={product.images[selectedImage].url}
                alt={product.images[selectedImage].alt || product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-9xl">🍓</div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-lg border-2 ${
                    selectedImage === index ? 'border-primary-600' : 'border-gray-200'
                  }`}
                >
                  <Image
                    src={image.url}
                    alt={image.alt || product.name}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <div className="mt-4 flex items-center gap-2">
            {product.availableForOneTime && (
              <Badge variant="secondary">Compra única</Badge>
            )}
            {product.availableForSubscription && (
              <Badge variant="outline">Disponible en suscripción</Badge>
            )}
            {isOutOfStock && <Badge variant="destructive">Agotado</Badge>}
          </div>

          <div className="mt-6">
            <span className="text-4xl font-bold text-primary-600">
              €{product.price.toFixed(2)}
            </span>
            <span className="ml-2 text-xl text-gray-500">/ {product.unit}</span>
          </div>

          <p className="mt-6 text-gray-700">{product.description}</p>

          {/* Quantity Selector */}
          <div className="mt-8">
            <Label htmlFor="quantity">Cantidad</Label>
            <div className="mt-2 flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={decrementQuantity}
                disabled={quantity <= product.minQuantity}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value)
                  if (val >= product.minQuantity && val <= product.stock) {
                    setQuantity(val)
                  }
                }}
                className="w-20 text-center"
                min={product.minQuantity}
                max={product.stock}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={incrementQuantity}
                disabled={quantity >= product.stock}
              >
                <Plus className="h-4 w-4" />
              </Button>
              <span className="text-sm text-gray-600">
                {product.stock} disponibles
              </span>
            </div>
            {product.minQuantity > 1 && (
              <p className="mt-2 text-sm text-gray-600">
                Cantidad mínima: {product.minQuantity} {product.unit}
              </p>
            )}
          </div>

          {/* Add to Cart */}
          <div className="mt-8 flex gap-4">
            <Button
              size="lg"
              className="flex-1 gap-2"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              <ShoppingCart className="h-5 w-5" />
              {isOutOfStock ? 'Agotado' : 'Añadir al carrito'}
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 space-y-4 border-t pt-8">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🚚</span>
              <div>
                <h3 className="font-semibold">Entrega rápida</h3>
                <p className="text-sm text-gray-600">
                  Recibe tu pedido en 24-48h en A Coruña y alrededores
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🌱</span>
              <div>
                <h3 className="font-semibold">Cultivo sostenible</h3>
                <p className="text-sm text-gray-600">
                  Sistema semi-hidropónico que ahorra agua y recursos
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <h3 className="font-semibold">Frescura garantizada</h3>
                <p className="text-sm text-gray-600">
                  Cosechadas el mismo día del envío
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

6.6. Criar página do carrinho

Criar src/app/[locale]/(main)/carrito/page.tsx:

'use client'

import { useCartStore } from '@/store/cartStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore()

  const total = getTotalPrice()
  const shippingCost = total > 50 ? 0 : 4.99
  const finalTotal = total + shippingCost

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="flex flex-col items-center py-12">
            <span className="text-6xl">🛒</span>
            <h2 className="mt-4 text-2xl font-bold">Tu carrito está vacío</h2>
            <p className="mt-2 text-gray-600">
              Añade productos para empezar tu compra
            </p>
            <Link href="/productos">
              <Button className="mt-6">Ver productos</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold">Carrito de compras</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-4 border-b pb-4 last:border-b-0"
                  >
                    <div className="relative h-24 w-24 overflow-hidden rounded-lg bg-gray-200">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-4xl">
                          🍓
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-gray-600">
                          €{item.price.toFixed(2)} / {item.unit}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.productId, parseInt(e.target.value))
                          }
                          className="h-8 w-16 text-center"
                          min={1}
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.productId)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                      <span className="text-lg font-bold">
                        €{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                className="mt-4 text-red-600"
                onClick={clearCart}
              >
                Vaciar carrito
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold">Resumen del pedido</h2>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">€{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Envío</span>
                  <span className="font-semibold">
                    {shippingCost === 0 ? 'Gratis' : `€${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                {total < 50 && (
                  <p className="text-sm text-gray-600">
                    Envío gratis en pedidos superiores a €50
                  </p>
                )}
                <div className="border-t pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary-600">€{finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <Link href="/checkout">
                <Button className="mt-6 w-full" size="lg">
                  Finalizar compra
                </Button>
              </Link>
              <Link href="/productos">
                <Button variant="outline" className="mt-2 w-full">
                  Seguir comprando
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

FASE 7: SISTEMA DE PAGAMENTOS (STRIPE + BIZUM)
7.1. Configurar Stripe

Criar src/lib/stripe.ts:

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})

7.2. Criar página de checkout

Criar src/app/[locale]/(main)/checkout/page.tsx:

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'react-hot-toast'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

type PaymentMethod = 'CARD' | 'BIZUM' | 'SEPA' | 'CASH_ON_DELIVERY'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const user = useAuthStore((state) => state.user)

  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CARD')

  // Shipping Address
  const [street, setStreet] = useState('')
  const [number, setNumber] = useState('')
  const [floor, setFloor] = useState('')
  const [door, setDoor] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [city, setCity] = useState('')
  const [province, setProvince] = useState('A Coruña')
  const [deliveryNotes, setDeliveryNotes] = useState('')

  const subtotal = getTotalPrice()
  const shippingCost = subtotal > 50 ? 0 : 4.99
  const tax = subtotal * 0.10 // IVA 10%
  const total = subtotal + shippingCost + tax

  useEffect(() => {
    if (!user) {
      router.push('/login')
    }
    if (items.length === 0) {
      router.push('/carrito')
    }
  }, [user, items, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Criar pedido
      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          shippingAddress: {
            street,
            number,
            floor,
            door,
            postalCode,
            city,
            province,
            deliveryNotes,
          },
          paymentMethod,
          subtotal,
          shippingCost,
          tax,
          total,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al crear el pedido')
      }

      // Se for pagamento online (CARD, BIZUM, SEPA), redirecionar para Stripe
      if (paymentMethod !== 'CASH_ON_DELIVERY') {
        const stripe = await stripePromise
        if (!stripe) throw new Error('Stripe não carregado')

        const { error } = await stripe.redirectToCheckout({
          sessionId: data.sessionId,
        })

        if (error) {
          throw new Error(error.message)
        }
      } else {
        // Contra-reembolso: limpar carrinho e redirecionar
        clearCart()
        toast.success('Pedido realizado con éxito')
        router.push(`/mi-cuenta/pedidos/${data.orderId}`)
      }
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold">Finalizar compra</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Shipping Address */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dirección de entrega</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="street">Calle *</Label>
                  <Input
                    id="street"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="number">Número *</Label>
                  <Input
                    id="number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="floor">Piso</Label>
                  <Input
                    id="floor"
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="door">Puerta</Label>
                  <Input
                    id="door"
                    value={door}
                    onChange={(e) => setDoor(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="postalCode">Código postal *</Label>
                  <Input
                    id="postalCode"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="city">Ciudad *</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="province">Provincia *</Label>
                <Select value={province} onValueChange={setProvince}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A Coruña">A Coruña</SelectItem>
                    <SelectItem value="Pontevedra">Pontevedra</SelectItem>
                    <SelectItem value="Lugo">Lugo</SelectItem>
                    <SelectItem value="Ourense">Ourense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="deliveryNotes">Instrucciones de entrega</Label>
                <Textarea
                  id="deliveryNotes"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="Ej: Dejar en portería, llamar al timbre, etc."
                />
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle>Método de pago</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={paymentMethod}
                onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
              >
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="CARD" id="card" />
                  <Label htmlFor="card" className="flex-1 cursor-pointer">
                    <div className="font-semibold">Tarjeta de crédito/débito</div>
                    <div className="text-sm text-gray-600">Visa, Mastercard, Amex</div>
                  </Label>
                  <span className="text-2xl">💳</span>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="BIZUM" id="bizum" />
                  <Label htmlFor="bizum" className="flex-1 cursor-pointer">
                    <div className="font-semibold">Bizum</div>
                    <div className="text-sm text-gray-600">Pago instantáneo</div>
                  </Label>
                  <span className="text-2xl">📱</span>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="SEPA" id="sepa" />
                  <Label htmlFor="sepa" className="flex-1 cursor-pointer">
                    <div className="font-semibold">Transferencia bancaria</div>
                    <div className="text-sm text-gray-600">SEPA Direct Debit</div>
                  </Label>
                  <span className="text-2xl">🏦</span>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="CASH_ON_DELIVERY" id="cash" />
                  <Label htmlFor="cash" className="flex-1 cursor-pointer">
                    <div className="font-semibold">Contra-reembolso</div>
                    <div className="text-sm text-gray-600">Paga al recibir</div>
                  </Label>
                  <span className="text-2xl">💵</span>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Resumen del pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>€{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Envío</span>
                  <span>{shippingCost === 0 ? 'Gratis' : `€${shippingCost.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">IVA (10%)</span>
                  <span>€{tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary-600">€{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Procesando...' : 'Confirmar pedido'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  )
}

7.3. Criar API para criar pedido

Criar src/app/api/orders/create/route.ts:

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { stripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const createOrderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number(),
      price: z.number(),
    })
  ),
  shippingAddress: z.object({
    street: z.string(),
    number: z.string(),
    floor: z.string().optional(),
    door: z.string().optional(),
    postalCode: z.string(),
    city: z.string(),
    province: z.string(),
    deliveryNotes: z.string().optional(),
  }),
  paymentMethod: z.enum(['CARD', 'BIZUM', 'SEPA', 'CASH_ON_DELIVERY']),
  subtotal: z.number(),
  shippingCost: z.number(),
  tax: z.number(),
  total: z.number(),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser()

    if (!authUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const data = createOrderSchema.parse(body)

    // Buscar usuário no banco
    const user = await prisma.user.findUnique({
      where: { supabaseId: authUser.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Criar endereço de entrega
    const shippingAddress = await prisma.address.create({
      data: {
        userId: user.id,
        type: 'SHIPPING',
        ...data.shippingAddress,
      },
    })

    // Gerar número do pedido
    const orderCount = await prisma.order.count()
    const orderNumber = `ORD-${new Date().getFullYear()}-${String(orderCount + 1).padStart(5, '0')}`

    // Criar pedido
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: user.id,
        shippingAddressId: shippingAddress.id,
        billingAddressId: shippingAddress.id, // Usar mesmo endereço
        paymentMethod: data.paymentMethod,
        subtotal: data.subtotal,
        shippingCost: data.shippingCost,
        tax: data.tax,
        total: data.total,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    })

    // Se não for contra-reembolso, criar sessão do Stripe
    if (data.paymentMethod !== 'CASH_ON_DELIVERY') {
      const session = await stripe.checkout.sessions.create({
        payment_method_types:
          data.paymentMethod === 'BIZUM'
            ? ['card'] // Bizum via Stripe (ainda não suportado diretamente)
            : data.paymentMethod === 'SEPA'
            ? ['sepa_debit']
            : ['card'],
        line_items: data.items.map((item) => ({
          price_data: {
            currency: 'eur',
            product_data: {
              name: `Producto ${item.productId}`,
            },
            unit_amount: Math.round(item.price * 100),
          },
          quantity: item.quantity,
        })),
        mode: 'payment',
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/cancel`,
        metadata: {
          orderId: order.id,
        },
      })

      // Atualizar pedido com ID da sessão do Stripe
      await prisma.order.update({
        where: { id: order.id },
        data: { stripePaymentIntentId: session.id },
      })

      return NextResponse.json({ sessionId: session.id, orderId: order.id })
    }

    return NextResponse.json({ orderId: order.id })
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

7.4. Criar webhook do Stripe

Criar src/app/api/webhooks/stripe/route.ts:

import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error: any) {
    console.error('Webhook signature verification failed:', error.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  // Handle event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const orderId = session.metadata?.orderId

      if (orderId) {
        await prisma.order.update({
          where: { id: orderId },
          data: {
            status: 'PAID',
            paymentStatus: 'PAID',
            paidAt: new Date(),
          },
        })
      }
      break
    }

    case 'payment_intent.payment_failed': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      // Handle failed payment
      console.error('Payment failed:', paymentIntent.id)
      break
    }
  }

  return NextResponse.json({ received: true })
}

FASE 8: SISTEMA DE ASSINATURAS
8.1. Criar página de assinaturas

Criar src/app/[locale]/(main)/suscripciones/page.tsx:

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    id: 'weekly',
    name: 'Semanal',
    frequency: 'WEEKLY',
    description: 'Fresas frescas cada semana',
    price: 12.99,
    savings: 0,
    features: [
      'Entrega cada 7 días',
      '500g de fresas premium',
      'Envío gratis',
      'Cancela cuando quieras',
    ],
  },
  {
    id: 'biweekly',
    name: 'Quincenal',
    frequency: 'BIWEEKLY',
    description: 'Fresas frescas cada 15 días',
    price: 11.99,
    savings: 8,
    features: [
      'Entrega cada 15 días',
      '500g de fresas premium',
      'Envío gratis',
      'Ahorra 8% vs compra única',
      'Cancela cuando quieras',
    ],
    popular: true,
  },
  {
    id: 'monthly',
    name: 'Mensual',
    frequency: 'MONTHLY',
    description: 'Fresas frescas cada mes',
    price: 10.99,
    savings: 15,
    features: [
      'Entrega cada 30 días',
      '500g de fresas premium',
      'Envío gratis',
      'Ahorra 15% vs compra única',
      'Cancela cuando quieras',
    ],
  },
]

export default function SubscriptionsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Suscripciones de fresas</h1>
        <p className="mt-4 text-xl text-gray-600">
          Recibe fresas frescas regularmente y ahorra dinero
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`relative ${plan.popular ? 'border-primary-600 border-2' : ''}`}
          >
            {plan.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                Más popular
              </Badge>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <p className="text-sm text-gray-600">{plan.description}</p>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <span className="text-4xl font-bold">€{plan.price}</span>
                <span className="text-gray-600">/ entrega</span>
                {plan.savings > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    Ahorra {plan.savings}%
                  </Badge>
                )}
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary-600 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/suscripciones/crear?plan=${plan.frequency}`}>
                <Button
                  className="mt-6 w-full"
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Suscribirse
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center">Preguntas frecuentes</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold">¿Puedo cancelar en cualquier momento?</h3>
              <p className="mt-2 text-sm text-gray-600">
                Sí, puedes cancelar tu suscripción en cualquier momento desde tu cuenta.
                No hay permanencia ni penalizaciones.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold">¿Puedo pausar mi suscripción?</h3>
              <p className="mt-2 text-sm text-gray-600">
                Sí, puedes pausar tu suscripción temporalmente si vas de vacaciones o
                necesitas un descanso.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold">¿Cuándo se realiza el cobro?</h3>
              <p className="mt-2 text-sm text-gray-600">
                El cobro se realiza automáticamente el día antes de cada entrega
                programada.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold">¿Puedo cambiar la frecuencia?</h3>
              <p className="mt-2 text-sm text-gray-600">
                Sí, puedes cambiar entre semanal, quincenal o mensual en cualquier
                momento desde tu cuenta.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

8.2. Criar API para criar assinatura

Criar src/app/api/subscriptions/create/route.ts:

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { stripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const createSubscriptionSchema = z.object({
  frequency: z.enum(['WEEKLY', 'BIWEEKLY', 'MONTHLY']),
  addressId: z.string(),
  paymentMethod: z.enum(['CARD', 'BIZUM', 'SEPA']),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number(),
      price: z.number(),
    })
  ),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser()

    if (!authUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const data = createSubscriptionSchema.parse(body)

    const user = await prisma.user.findUnique({
      where: { supabaseId: authUser.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Calcular valores
    const subtotal = data.items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const tax = subtotal * 0.10
    const total = subtotal + tax

    // Calcular próxima entrega
    const now = new Date()
    const nextDeliveryDate = new Date(now)
    if (data.frequency === 'WEEKLY') {
      nextDeliveryDate.setDate(now.getDate() + 7)
    } else if (data.frequency === 'BIWEEKLY') {
      nextDeliveryDate.setDate(now.getDate() + 15)
    } else {
      nextDeliveryDate.setMonth(now.getMonth() + 1)
    }

    // Gerar número da assinatura
    const subCount = await prisma.subscription.count()
    const subscriptionNumber = `SUB-${new Date().getFullYear()}-${String(subCount + 1).padStart(5, '0')}`

    // Criar assinatura no Stripe
    const stripeCustomer = await stripe.customers.create({
      email: user.email,
      metadata: {
        userId: user.id,
      },
    })

    const stripeSubscription = await stripe.subscriptions.create({
      customer: stripeCustomer.id,
      items: data.items.map((item) => ({
        price_data: {
          currency: 'eur',
          product_data: {
            name: `Producto ${item.productId}`,
          },
          unit_amount: Math.round(item.price * 100),
          recurring: {
            interval:
              data.frequency === 'WEEKLY'
                ? 'week'
                : data.frequency === 'MONTHLY'
                ? 'month'
                : 'week',
            interval_count: data.frequency === 'BIWEEKLY' ? 2 : 1,
          },
        },
        quantity: item.quantity,
      })),
      metadata: {
        userId: user.id,
      },
    })

    // Criar assinatura no banco
    const subscription = await prisma.subscription.create({
      data: {
        subscriptionNumber,
        userId: user.id,
        frequency: data.frequency,
        addressId: data.addressId,
        paymentMethod: data.paymentMethod,
        stripeSubscriptionId: stripeSubscription.id,
        subtotal,
        tax,
        total,
        nextDeliveryDate,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    })

    return NextResponse.json({ subscription })
  } catch (error) {
    console.error('Create subscription error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

FASE 9: PAINEL DE ADMINISTRAÇÃO (BÁSICO)
9.1. Criar página de conta do usuário

Criar src/app/[locale]/(main)/mi-cuenta/page.tsx:

'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { Package, Calendar, MapPin, User } from 'lucide-react'

export default function MyAccountPage() {
  const user = useAuthStore((state) => state.user)
  const [orders, setOrders] = useState([])
  const [subscriptions, setSubscriptions] = useState([])

  useEffect(() => {
    // Buscar pedidos e assinaturas
    fetch('/api/orders/my-orders')
      .then((res) => res.json())
      .then((data) => setOrders(data.orders))

    fetch('/api/subscriptions/my-subscriptions')
      .then((res) => res.json())
      .then((data) => setSubscriptions(data.subscriptions))
  }, [])

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold">Mi cuenta</h1>
      <p className="mt-2 text-gray-600">Gestiona tus pedidos y suscripciones</p>

      <Tabs defaultValue="orders" className="mt-8">
        <TabsList>
          <TabsTrigger value="orders">Pedidos</TabsTrigger>
          <TabsTrigger value="subscriptions">Suscripciones</TabsTrigger>
          <TabsTrigger value="addresses">Direcciones</TabsTrigger>
          <TabsTrigger value="profile">Perfil</TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="mt-6">
          <div className="space-y-4">
            {orders.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center py-12">
                  <Package className="h-12 w-12 text-gray-400" />
                  <p className="mt-4 text-gray-600">No tienes pedidos aún</p>
                  <Link href="/productos">
                    <Button className="mt-4">Comprar ahora</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              orders.map((order: any) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 classNam
