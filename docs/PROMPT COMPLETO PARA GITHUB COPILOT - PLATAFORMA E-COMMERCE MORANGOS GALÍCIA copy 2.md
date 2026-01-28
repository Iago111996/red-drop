PROMPT PARA COPILOT - PARTE 3/3
CONTINUACIÓN DE LAS FASES FINALES
FASE 9: PANEL DE ADMINISTRACIÓN (CONTINUACIÓN)
9.2. Panel de Administración - Dashboard Principal

Archivo: src/app/[locale]/admin/page.tsx

import { redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase-server';
import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Users, ShoppingCart, TrendingUp } from 'lucide-react';

export default async function AdminDashboard() {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Verificar si es admin
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { role: true }
  });

  if (dbUser?.role !== 'ADMIN') {
    redirect('/');
  }

  // Obtener estadísticas
  const [totalProducts, totalUsers, totalOrders, totalRevenue] = await Promise.all([
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: 'DELIVERED' }
    })
  ]);

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Panel de Administración</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Pedidos</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat('es-ES', {
                style: 'currency',
                currency: 'EUR'
              }).format(totalRevenue._sum.total || 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <a href="/admin/products/new" className="block p-3 border rounded hover:bg-gray-50">
              Añadir Nuevo Producto
            </a>
            <a href="/admin/orders" className="block p-3 border rounded hover:bg-gray-50">
              Gestionar Pedidos
            </a>
            <a href="/admin/subscriptions" className="block p-3 border rounded hover:bg-gray-50">
              Gestionar Suscripciones
            </a>
            <a href="/admin/users" className="block p-3 border rounded hover:bg-gray-50">
              Gestionar Usuarios
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pedidos Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Aquí irá la lista de pedidos recientes */}
            <p className="text-sm text-muted-foreground">
              Implementar lista de pedidos recientes
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

9.3. Gestión de Productos

Archivo: src/app/[locale]/admin/products/page.tsx

import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Edit, Trash2 } from 'lucide-react';

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      category: true,
      _count: {
        select: { orderItems: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Gestión de Productos</h1>
        <Link href="/admin/products/new">
          <Button>Añadir Producto</Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Producto
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Categoría
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Precio
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Ventas
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Estado
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-10 w-10 rounded object-cover mr-3"
                      />
                    )}
                    <div className="text-sm font-medium text-gray-900">
                      {product.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.category.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {product.price.toFixed(2)}€
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {product.stock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product._count.orderItems}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    product.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <Link href={`/admin/products/${product.id}/edit`}>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

9.4. Formulario de Producto (Crear/Editar)

Archivo: src/app/[locale]/admin/products/new/page.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

const productSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  price: z.number().positive('El precio debe ser positivo'),
  stock: z.number().int().nonnegative('El stock no puede ser negativo'),
  categoryId: z.string().min(1, 'Selecciona una categoría'),
  unit: z.enum(['KG', 'UNIT', 'PACK']),
  minQuantity: z.number().int().positive().optional(),
  isActive: z.boolean(),
  isFeatured: z.boolean(),
  availableForSubscription: z.boolean(),
  availableForOneTime: z.boolean(),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function NewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      isActive: true,
      isFeatured: false,
      availableForSubscription: true,
      availableForOneTime: true,
      unit: 'KG'
    }
  });

  const onSubmit = async (data: ProductFormData) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error('Error al crear producto');

      router.push('/admin/products');
      router.refresh();
    } catch (error) {
      console.error('Error:', error);
      alert('Error al crear el producto');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Añadir Nuevo Producto</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <Label htmlFor="name">Nombre del Producto *</Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="Ej: Fresas Premium"
          />
          {errors.name && (
            <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="description">Descripción *</Label>
          <Textarea
            id="description"
            {...register('description')}
            placeholder="Describe el producto..."
            rows={4}
          />
          {errors.description && (
            <p className="text-sm text-red-600 mt-1">{errors.description.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="price">Precio (€) *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              {...register('price', { valueAsNumber: true })}
              placeholder="9.99"
            />
            {errors.price && (
              <p className="text-sm text-red-600 mt-1">{errors.price.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="stock">Stock *</Label>
            <Input
              id="stock"
              type="number"
              {...register('stock', { valueAsNumber: true })}
              placeholder="100"
            />
            {errors.stock && (
              <p className="text-sm text-red-600 mt-1">{errors.stock.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="unit">Unidad de Medida *</Label>
            <select
              id="unit"
              {...register('unit')}
              className="w-full border rounded-md px-3 py-2"
            >
              <option value="KG">Kilogramo (KG)</option>
              <option value="UNIT">Unidad</option>
              <option value="PACK">Pack</option>
            </select>
          </div>

          <div>
            <Label htmlFor="minQuantity">Cantidad Mínima (opcional)</Label>
            <Input
              id="minQuantity"
              type="number"
              {...register('minQuantity', { valueAsNumber: true })}
              placeholder="1"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="categoryId">Categoría *</Label>
          <Input
            id="categoryId"
            {...register('categoryId')}
            placeholder="ID de la categoría"
          />
          {errors.categoryId && (
            <p className="text-sm text-red-600 mt-1">{errors.categoryId.message}</p>
          )}
        </div>

        <div className="space-y-4 border-t pt-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="isActive">Producto Activo</Label>
            <Switch
              id="isActive"
              checked={watch('isActive')}
              onCheckedChange={(checked) => setValue('isActive', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="isFeatured">Producto Destacado</Label>
            <Switch
              id="isFeatured"
              checked={watch('isFeatured')}
              onCheckedChange={(checked) => setValue('isFeatured', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="availableForSubscription">Disponible para Suscripción</Label>
            <Switch
              id="availableForSubscription"
              checked={watch('availableForSubscription')}
              onCheckedChange={(checked) => setValue('availableForSubscription', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="availableForOneTime">Disponible para Compra Individual</Label>
            <Switch
              id="availableForOneTime"
              checked={watch('availableForOneTime')}
              onCheckedChange={(checked) => setValue('availableForOneTime', checked)}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading ? 'Creando...' : 'Crear Producto'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isLoading}
          >
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  );
}

9.5. API para Gestión de Productos

Archivo: src/app/api/admin/products/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase-server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(3),
  description: z.string().min(10),
  price: z.number().positive(),
  stock: z.number().int().nonnegative(),
  categoryId: z.string(),
  unit: z.enum(['KG', 'UNIT', 'PACK']),
  minQuantity: z.number().int().positive().optional(),
  isActive: z.boolean(),
  isFeatured: z.boolean(),
  availableForSubscription: z.boolean(),
  availableForOneTime: z.boolean(),
});

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Verificar si es admin
    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { role: true }
    });

    if (dbUser?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
    }

    const body = await request.json();
    const validatedData = productSchema.parse(body);

    const product = await prisma.product.create({
      data: {
        ...validatedData,
        images: [], // Añadir lógica de subida de imágenes después
      }
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

FASE 10: GESTIÓN DE PEDIDOS Y LOGÍSTICA
10.1. Página de Gestión de Pedidos

Archivo: src/app/[locale]/admin/orders/page.tsx

import { prisma } from '@/lib/prisma';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  PREPARING: 'bg-purple-100 text-purple-800',
  SHIPPED: 'bg-indigo-100 text-indigo-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

const statusLabels = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmado',
  PREPARING: 'Preparando',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
};

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      user: {
        select: {
          name: true,
          email: true
        }
      },
      shippingAddress: true,
      orderItems: {
        include: {
          product: {
            select: {
              name: true,
              images: true
            }
          }
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Gestión de Pedidos</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-lg">Pedido #{order.orderNumber}</h3>
                <p className="text-sm text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString('es-ES', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Cliente: {order.user.name} ({order.user.email})
                </p>
              </div>
              <Badge className={statusColors[order.status]}>
                {statusLabels[order.status]}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h4 className="font-medium text-sm mb-2">Productos:</h4>
                <ul className="space-y-1">
                  {order.orderItems.map((item) => (
                    <li key={item.id} className="text-sm text-gray-600">
                      {item.product.name} x {item.quantity} - {item.price.toFixed(2)}€
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-2">Dirección de Envío:</h4>
                <p className="text-sm text-gray-600">
                  {order.shippingAddress.street}, {order.shippingAddress.number}
                  {order.shippingAddress.floor && `, ${order.shippingAddress.floor}`}
                  <br />
                  {order.shippingAddress.postalCode} {order.shippingAddress.city}
                  <br />
                  {order.shippingAddress.province}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              <div>
                <p className="text-sm text-gray-600">
                  Método de pago: <span className="font-medium">{order.paymentMethod}</span>
                </p>
                <p className="text-lg font-bold mt-1">
                  Total: {order.total.toFixed(2)}€
                </p>
              </div>
              <Link href={`/admin/orders/${order.id}`}>
                <Button>Ver Detalles</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

10.2. Detalle de Pedido con Cambio de Estado

Archivo: src/app/[locale]/admin/orders/[id]/page.tsx

import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import OrderStatusUpdater from '@/components/admin/OrderStatusUpdater';

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: {
      user: true,
      shippingAddress: true,
      billingAddress: true,
      orderItems: {
        include: {
          product: true
        }
      }
    }
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Pedido #{order.orderNumber}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold text-lg mb-4">Información del Cliente</h2>
          <dl className="space-y-2">
            <div>
              <dt className="text-sm text-gray-600">Nombre:</dt>
              <dd className="font-medium">{order.user.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600">Email:</dt>
              <dd className="font-medium">{order.user.email}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600">Teléfono:</dt>
              <dd className="font-medium">{order.user.phone || 'No proporcionado'}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold text-lg mb-4">Estado del Pedido</h2>
          <OrderStatusUpdater orderId={order.id} currentStatus={order.status} />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="font-semibold text-lg mb-4">Productos</h2>
        <table className="w-full">
          <thead className="border-b">
            <tr>
              <th className="text-left py-2">Producto</th>
              <th className="text-center py-2">Cantidad</th>
              <th className="text-right py-2">Precio Unit.</th>
              <th className="text-right py-2">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.orderItems.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-3">{item.product.name}</td>
                <td className="text-center">{item.quantity}</td>
                <td className="text-right">{item.price.toFixed(2)}€</td>
                <td className="text-right">{(item.quantity * item.price).toFixed(2)}€</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} className="text-right py-3 font-semibold">Subtotal:</td>
              <td className="text-right">{order.subtotal.toFixed(2)}€</td>
            </tr>
            <tr>
              <td colSpan={3} className="text-right py-3 font-semibold">Envío:</td>
              <td className="text-right">{order.shippingCost.toFixed(2)}€</td>
            </tr>
            <tr className="text-lg">
              <td colSpan={3} className="text-right py-3 font-bold">Total:</td>
              <td className="text-right font-bold">{order.total.toFixed(2)}€</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold text-lg mb-4">Dirección de Envío</h2>
          <address className="not-italic text-gray-700">
            {order.shippingAddress.street}, {order.shippingAddress.number}
            {order.shippingAddress.floor && <>, {order.shippingAddress.floor}</>}
            <br />
            {order.shippingAddress.postalCode} {order.shippingAddress.city}
            <br />
            {order.shippingAddress.province}
          </address>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold text-lg mb-4">Información de Pago</h2>
          <dl className="space-y-2">
            <div>
              <dt className="text-sm text-gray-600">Método:</dt>
              <dd className="font-medium">{order.paymentMethod}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600">Estado:</dt>
              <dd className="font-medium">{order.paymentStatus}</dd>
            </div>
            {order.stripePaymentIntentId && (
              <div>
                <dt className="text-sm text-gray-600">ID de Transacción:</dt>
                <dd className="font-mono text-xs">{order.stripePaymentIntentId}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}

10.3. Componente para Actualizar Estado del Pedido

Archivo: src/components/admin/OrderStatusUpdater.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const statuses = [
  { value: 'PENDING', label: 'Pendiente' },
  { value: 'CONFIRMED', label: 'Confirmado' },
  { value: 'PREPARING', label: 'Preparando' },
  { value: 'SHIPPED', label: 'Enviado' },
  { value: 'DELIVERED', label: 'Entregado' },
  { value: 'CANCELLED', label: 'Cancelado' },
];

interface OrderStatusUpdaterProps {
  orderId: string;
  currentStatus: string;
}

export default function OrderStatusUpdater({ orderId, currentStatus }: OrderStatusUpdaterProps) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      if (!response.ok) throw new Error('Error al actualizar');

      router.refresh();
      alert('Estado actualizado correctamente');
    } catch (error) {
      console.error('Error:', error);
      alert('Error al actualizar el estado');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="status">Estado del Pedido</Label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border rounded-md px-3 py-2 mt-1"
        >
          {statuses.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <Button
        onClick={handleUpdate}
        disabled={isLoading || status === currentStatus}
        className="w-full"
      >
        {isLoading ? 'Actualizando...' : 'Actualizar Estado'}
      </Button>
    </div>
  );
}

10.4. API para Actualizar Estado del Pedido

Archivo: src/app/api/admin/orders/[id]/status/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase-server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const statusSchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'PREPARING', 'SHIPPED', 'DELIVERED', 'CANCELLED'])
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { role: true }
    });

    if (dbUser?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
    }

    const body = await request.json();
    const { status } = statusSchema.parse(body);

    const order = await prisma.order.update({
      where: { id: params.id },
      data: { status }
    });

    // Aquí podrías enviar un email al cliente notificando el cambio de estado
    // await sendOrderStatusEmail(order);

    return NextResponse.json(order);
  } catch (error) {
    console.error('Error updating order status:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

FASE 11: NOTIFICACIONES Y EMAILS
11.1. Configuración de Resend

Archivo: src/lib/email.ts

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendOrderConfirmationEmail(order: any) {
  try {
    await resend.emails.send({
      from: 'Fresas Galicia <pedidos@fresasgalicia.com>',
      to: order.user.email,
      subject: `Confirmación de Pedido #${order.orderNumber}`,
      html: `
        <h1>¡Gracias por tu pedido!</h1>
        <p>Hola ${order.user.name},</p>
        <p>Hemos recibido tu pedido #${order.orderNumber} correctamente.</p>
        <h2>Resumen del pedido:</h2>
        <ul>
          ${order.orderItems.map((item: any) => `
            <li>${item.product.name} x ${item.quantity} - ${item.price.toFixed(2)}€</li>
          `).join('')}
        </ul>
        <p><strong>Total: ${order.total.toFixed(2)}€</strong></p>
        <p>Te mantendremos informado sobre el estado de tu pedido.</p>
        <p>Saludos,<br>El equipo de Fresas Galicia</p>
      `
    });
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

export async function sendSubscriptionConfirmationEmail(subscription: any) {
  try {
    await resend.emails.send({
      from: 'Fresas Galicia <suscripciones@fresasgalicia.com>',
      to: subscription.user.email,
      subject: 'Confirmación de Suscripción',
      html: `
        <h1>¡Bienvenido a tu suscripción!</h1>
        <p>Hola ${subscription.user.name},</p>
        <p>Tu suscripción ${subscription.plan.name} ha sido activada correctamente.</p>
        <p><strong>Frecuencia:</strong> ${subscription.frequency}</p>
        <p><strong>Próxima entrega:</strong> ${new Date(subscription.nextDeliveryDate).toLocaleDateString('es-ES')}</p>
        <p>Recibirás tus productos frescos de forma automática según la frecuencia seleccionada.</p>
        <p>Saludos,<br>El equipo de Fresas Galicia</p>
      `
    });
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

export async function sendOrderStatusEmail(order: any) {
  const statusMessages: Record<string, string> = {
    CONFIRMED: 'Tu pedido ha sido confirmado y está siendo procesado.',
    PREPARING: 'Estamos preparando tu pedido con mucho cariño.',
    SHIPPED: '¡Tu pedido está en camino!',
    DELIVERED: 'Tu pedido ha sido entregado. ¡Disfrútalo!',
    CANCELLED: 'Tu pedido ha sido cancelado.'
  };

  try {
    await resend.emails.send({
      from: 'Fresas Galicia <pedidos@fresasgalicia.com>',
      to: order.user.email,
      subject: `Actualización de Pedido #${order.orderNumber}`,
      html: `
        <h1>Actualización de tu pedido</h1>
        <p>Hola ${order.user.name},</p>
        <p>${statusMessages[order.status]}</p>
        <p><strong>Pedido:</strong> #${order.orderNumber}</p>
        <p><strong>Estado:</strong> ${order.status}</p>
        <p>Puedes ver los detalles completos de tu pedido en tu cuenta.</p>
        <p>Saludos,<br>El equipo de Fresas Galicia</p>
      `
    });
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

11.2. Integrar Envío de Emails en las APIs

Actualizar el archivo src/app/api/orders/route.ts para incluir el envío de email:

// Después de crear el pedido, añadir:
await sendOrderConfirmationEmail(order);


Actualizar el archivo src/app/api/admin/orders/[id]/status/route.ts:

// Después de actualizar el estado, añadir:
await sendOrderStatusEmail(order);

FASE 12: PWA Y OPTIMIZACIONES FINALES
12.1. Configuración de PWA

Archivo: next.config.js (actualizar)

const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development'
});

module.exports = withPWA({
  reactStrictMode: true,
  images: {
    domains: ['your-supabase-project.supabase.co'],
  },
});

12.2. Manifest de la PWA

Archivo: public/manifest.json

{
  "name": "Fresas Galicia",
  "short_name": "Fresas",
  "description": "Fresas frescas de Galicia a tu puerta",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#10b981",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}

12.3. Metadata para SEO

Archivo: src/app/[locale]/layout.tsx (actualizar metadata)

export const metadata: Metadata = {
  title: {
    default: 'Fresas Galicia - Fresas Frescas a Domicilio',
    template: '%s | Fresas Galicia'
  },
  description: 'Fresas frescas de Galicia cultivadas de forma sostenible. Entrega a domicilio en A Coruña y toda Galicia. Suscripciones y compra individual.',
  keywords: ['fresas', 'galicia', 'a coruña', 'fresas frescas', 'entrega a domicilio', 'suscripción', 'agricultura sostenible'],
  authors: [{ name: 'Fresas Galicia' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://fresasgalicia.com',
    siteName: 'Fresas Galicia',
    title: 'Fresas Galicia - Fresas Frescas a Domicilio',
    description: 'Fresas frescas de Galicia cultivadas de forma sostenible',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fresas Galicia'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fresas Galicia',
    description: 'Fresas frescas de Galicia a tu puerta',
    images: ['/og-image.jpg']
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png'
  }
};

12.4. Robots.txt y Sitemap

Archivo: public/robots.txt

User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://fresasgalicia.com/sitemap.xml


Archivo: src/app/sitemap.ts

import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://fresasgalicia.com';

  // Obtener productos activos
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { id: true, updatedAt: true }
  });

  const productUrls = products.map((product) => ({
    url: `${baseUrl}/products/${product.id}`,
    lastModified: product.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/subscriptions`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...productUrls,
  ];
}

12.5. Variables de Entorno Finales

Archivo: .env.example

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/fresas_galicia"

# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Resend
RESEND_API_KEY="re_..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"

FASE 13: TESTING Y DEPLOYMENT
13.1. Scripts de Package.json

Archivo: package.json (añadir scripts)

{
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts"
  }
}

13.2. Deployment en Vercel

Conectar repositorio Git a Vercel

Configurar variables de entorno en Vercel:

Ir a Project Settings > Environment Variables

Añadir todas las variables del .env

Configurar Supabase para producción:

Crear proyecto de producción en Supabase

Actualizar las URLs y keys en Vercel

Configurar Stripe Webhooks:

Ir a Stripe Dashboard > Webhooks

Añadir endpoint: https://tu-dominio.vercel.app/api/webhooks/stripe

Copiar el webhook secret y añadirlo a Vercel

Deploy:
Vercel desplegará automáticamente en cada push a main
13.3. Checklist Final

Todas las variables de entorno configuradas

Base de datos migrada y con datos de prueba

Supabase Auth configurado correctamente

Stripe configurado con webhooks

Resend configurado para emails

PWA manifest y service worker funcionando

SEO metadata completa

Sitemap generado

Robots.txt configurado

Imágenes optimizadas

Traducciones completas (ES/GL/EN)

Panel de administración funcional

Sistema de pedidos funcionando

Sistema de suscripciones funcionando

Notificaciones por email funcionando

Responsive design verificado

Testing en diferentes navegadores

Performance optimizado (Lighthouse > 90)

NOTAS FINALES PARA EL COPILOT
Orden de Implementación Recomendado:

Primero: FASE 0-2 (Setup, Database, Auth)

Segundo: FASE 3-4 (Layout, i18n, Components)

Tercero: FASE 5-6 (State, Pages principales)

Cuarto: FASE 7-8 (Payments, Subscriptions)

Quinto: FASE 9-10 (Admin, Orders)

Sexto: FASE 11-12 (Emails, PWA, SEO)

Séptimo: FASE 13 (Testing, Deployment)

Puntos Críticos a Verificar:
Seguridad:

Middleware protegiendo rutas admin

Validación de datos con Zod en todas las APIs

Variables de entorno nunca expuestas en cliente

Performance:

Usar Server Components por defecto

Client Components solo cuando sea necesario

Lazy loading de imágenes

Caché de Prisma queries

UX:

Loading states en todos los formularios

Error handling apropiado

Feedback visual en todas las acciones

Responsive en todos los breakpoints

Datos:

Transacciones de Prisma para operaciones críticas

Validación de stock antes de crear pedidos

Manejo de concurrencia en suscripciones

Próximos Pasos Después de la Implementación:

Añadir sistema de reviews/valoraciones

Implementar programa de referidos

Añadir blog para SEO

Integrar analytics (Google Analytics, Plausible)

Añadir chat de soporte (Intercom, Crisp)

Implementar sistema de cupones/descuentos

Añadir tracking de envíos en tiempo real

Crear app móvil nativa (React Native)

¡PROYECTO COMPLETO!

Este prompt contiene toda la información necesaria para implementar el ecosistema completo de Fresas Galicia. Sigue las fases en orden y verifica cada checklist antes de pasar a la siguiente fase.

¡Buena suerte con el desarrollo! 🍓