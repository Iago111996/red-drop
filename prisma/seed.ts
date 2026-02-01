import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🍓 Iniciando seed da base de dados Gota Vermelha...\n");

  // Limpar dados existentes
  console.log("🧹 Limpando dados existentes...");
  await prisma.loyaltyTransaction.deleteMany();
  await prisma.loyaltyPoints.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.review.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.subscriptionItem.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.product.deleteMany();
  await prisma.address.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.userProfile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.deliveryZoneConfig.deleteMany();

  // Criar utilizador admin
  console.log("👤 Criando utilizador admin...");
  const adminPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.create({
    data: {
      email: "admin@gotavermelha.com",
      passwordHash: adminPassword,
      fullName: "Administrador",
      userType: "ADMIN",
    },
  });

  // Criar clientes de teste
  console.log("👥 Criando clientes de teste...");
  const customerPassword = await bcrypt.hash("cliente123", 12);

  const customers = await Promise.all([
    prisma.user.create({
      data: {
        email: "maria@exemplo.com",
        passwordHash: customerPassword,
        fullName: "Maria García",
        phone: "+34 612 345 678",
        userType: "B2C",
      },
    }),
    prisma.user.create({
      data: {
        email: "carlos@exemplo.com",
        passwordHash: customerPassword,
        fullName: "Carlos Rodríguez",
        phone: "+34 623 456 789",
        userType: "B2C",
      },
    }),
    prisma.user.create({
      data: {
        email: "restaurante@exemplo.com",
        passwordHash: customerPassword,
        fullName: "Restaurante A Galega",
        phone: "+34 634 567 890",
        userType: "B2B",
      },
    }),
  ]);

  // Criar LoyaltyPoints para clientes
  console.log("🏆 Criando pontos de fidelidade...");
  await Promise.all([
    prisma.loyaltyPoints.create({
      data: {
        userId: customers[0].id,
        pointsBalance: 1800,
        totalEarned: 2000,
        totalSpent: 200,
        tier: "GOLD",
      },
    }),
    prisma.loyaltyPoints.create({
      data: {
        userId: customers[1].id,
        pointsBalance: 750,
        totalEarned: 800,
        totalSpent: 50,
        tier: "SILVER",
      },
    }),
    prisma.loyaltyPoints.create({
      data: {
        userId: customers[2].id,
        pointsBalance: 200,
        totalEarned: 200,
        totalSpent: 0,
        tier: "BRONZE",
      },
    }),
  ]);

  // Criar endereços para os clientes
  console.log("📍 Criando endereços...");
  const addresses = await Promise.all([
    prisma.address.create({
      data: {
        userId: customers[0].id,
        addressType: "shipping",
        name: "Maria García",
        street: "Rúa Real",
        number: "45",
        city: "Santiago de Compostela",
        postalCode: "15702",
        province: "A Coruña",
        country: "ES",
        isDefault: true,
      },
    }),
    prisma.address.create({
      data: {
        userId: customers[1].id,
        addressType: "shipping",
        name: "Carlos Rodríguez",
        street: "Avenida de la Marina",
        number: "12",
        city: "A Coruña",
        postalCode: "15001",
        province: "A Coruña",
        country: "ES",
        isDefault: true,
      },
    }),
  ]);

  // Criar produtos
  console.log("🍓 Criando produtos...");
  const products = await Promise.all([
    // Morangos Frescos
    prisma.product.create({
      data: {
        sku: "MG-500",
        nameEs: "Fresas Gallegas - 500g",
        nameGl: "Amorodos Galegos - 500g",
        nameEn: "Galician Strawberries - 500g",
        slug: "fresas-gallegas-500g",
        descriptionEs:
          "Fresas frescas cultivadas en las tierras fértiles de Galicia. Recogidas a mano en el punto ideal de maduración.",
        descriptionGl:
          "Amorodos frescos cultivados nas terras fértiles de Galicia. Collidos a man no punto ideal de maduración.",
        descriptionEn:
          "Fresh strawberries grown in the fertile lands of Galicia. Hand-picked at the ideal ripening point.",
        category: "fresh",
        priceB2C: 6.99,
        priceB2B: 5.49,
        comparePrice: 8.99,
        unit: "unit_500g",
        weight: 500,
        stockQuantity: 150,
        isActive: true,
        isFeatured: true,
        imageUrls: [
          "/images/products/fresas-500g-1.jpg",
          "/images/products/fresas-500g-2.jpg",
        ],
        nutritionInfo: {
          calories: 32,
          carbs: 7.7,
          protein: 0.7,
          fat: 0.3,
          fiber: 2.0,
          vitaminC: 58.8,
        },
      },
    }),
    prisma.product.create({
      data: {
        sku: "MG-1000",
        nameEs: "Fresas Gallegas - 1kg",
        nameGl: "Amorodos Galegos - 1kg",
        nameEn: "Galician Strawberries - 1kg",
        slug: "fresas-gallegas-1kg",
        descriptionEs:
          "Pack familiar de fresas frescas gallegas. Ideal para familias o para disfrutar durante toda la semana.",
        descriptionGl:
          "Pack familiar de amorodos frescos galegos. Ideal para familias ou para gozar durante toda a semana.",
        descriptionEn:
          "Family pack of fresh Galician strawberries. Ideal for families or to enjoy throughout the week.",
        category: "fresh",
        priceB2C: 12.99,
        priceB2B: 10.49,
        comparePrice: 15.99,
        unit: "unit_1kg",
        weight: 1000,
        stockQuantity: 80,
        isActive: true,
        isFeatured: true,
        imageUrls: [
          "/images/products/fresas-1kg-1.jpg",
          "/images/products/fresas-1kg-2.jpg",
        ],
      },
    }),
    prisma.product.create({
      data: {
        sku: "MF-500",
        nameEs: "Fresas Congeladas - 500g",
        nameGl: "Amorodos Conxelados - 500g",
        nameEn: "Frozen Strawberries - 500g",
        slug: "fresas-congeladas-500g",
        descriptionEs:
          "Fresas congeladas en su punto óptimo de maduración. Perfectas para smoothies y postres.",
        descriptionGl:
          "Amorodos conxelados no seu punto óptimo de maduración. Perfectos para smoothies e postres.",
        descriptionEn:
          "Strawberries frozen at their optimal ripeness. Perfect for smoothies and desserts.",
        category: "frozen",
        priceB2C: 4.99,
        priceB2B: 3.99,
        unit: "unit_500g",
        weight: 500,
        stockQuantity: 200,
        isActive: true,
        isFeatured: false,
        imageUrls: ["/images/products/fresas-congeladas-1.jpg"],
      },
    }),
    prisma.product.create({
      data: {
        sku: "CM-350",
        nameEs: "Mermelada de Fresa Artesanal - 350g",
        nameGl: "Marmelada de Amorodo Artesanal - 350g",
        nameEn: "Artisan Strawberry Jam - 350g",
        slug: "mermelada-fresa-artesanal-350g",
        descriptionEs:
          "Mermelada artesanal hecha con fresas frescas de Galicia. Sin conservantes ni colorantes artificiales.",
        descriptionGl:
          "Marmelada artesanal feita con amorodos frescos de Galicia. Sen conservantes nin colorantes artificiais.",
        descriptionEn:
          "Artisan jam made with fresh strawberries from Galicia. No preservatives or artificial colors.",
        category: "jam",
        priceB2C: 5.99,
        priceB2B: 4.49,
        unit: "unit",
        weight: 350,
        stockQuantity: 100,
        isActive: true,
        isFeatured: false,
        imageUrls: [
          "/images/products/mermelada-1.jpg",
          "/images/products/mermelada-2.jpg",
        ],
      },
    }),
    prisma.product.create({
      data: {
        sku: "PF-SEMANAL",
        nameEs: "Pack Familiar Semanal - 2kg",
        nameGl: "Pack Familiar Semanal - 2kg",
        nameEn: "Weekly Family Pack - 2kg",
        slug: "pack-familiar-semanal-2kg",
        descriptionEs:
          "Pack familiar de fresas para toda la semana. Incluye 2kg de fresas seleccionadas.",
        descriptionGl:
          "Pack familiar de amorodos para toda a semana. Inclúe 2kg de amorodos seleccionados.",
        descriptionEn:
          "Family pack of strawberries for the whole week. Includes 2kg of selected strawberries.",
        category: "pack",
        priceB2C: 22.99,
        priceB2B: 18.99,
        comparePrice: 27.99,
        unit: "unit_2kg",
        weight: 2000,
        stockQuantity: 50,
        isActive: true,
        isFeatured: true,
        imageUrls: [
          "/images/products/pack-familia-1.jpg",
          "/images/products/pack-familia-2.jpg",
        ],
      },
    }),
  ]);

  // Criar cupões
  console.log("🎟️ Criando cupões...");
  await Promise.all([
    prisma.coupon.create({
      data: {
        code: "BEMVINDO10",
        name: "Bienvenida 10%",
        description: "10% de descuento para nuevos clientes",
        discountType: "percentage",
        discountValue: 10,
        minPurchaseAmount: 20,
        maxUses: 1000,
        maxUsesPerUser: 1,
        currentUses: 0,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        applicableCategories: [],
        applicableUserTypes: [],
        isActive: true,
      },
    }),
    prisma.coupon.create({
      data: {
        code: "VERANO2024",
        name: "Verano 2024",
        description: "15% de descuento de verano",
        discountType: "percentage",
        discountValue: 15,
        minPurchaseAmount: 30,
        maxUses: 500,
        maxUsesPerUser: 1,
        currentUses: 0,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        applicableCategories: ["fresh", "frozen"],
        applicableUserTypes: ["B2C"],
        isActive: true,
      },
    }),
    prisma.coupon.create({
      data: {
        code: "ENVIOGRATIS",
        name: "Envío Gratis",
        description: "Envío gratis en compras superiores a 50€",
        discountType: "free_shipping",
        discountValue: 5.99,
        minPurchaseAmount: 50,
        maxUses: null,
        currentUses: 0,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
        applicableCategories: [],
        applicableUserTypes: [],
        isActive: true,
      },
    }),
  ]);

  // Criar configurações de zonas de entrega
  console.log("🚚 Criando zonas de entrega...");
  await Promise.all([
    prisma.deliveryZoneConfig.create({
      data: {
        zoneCode: "santiago",
        zoneName: "Santiago de Compostela",
        postalCodes: ["15701", "15702", "15703", "15704", "15705", "15706"],
        deliveryCost: 0,
        freeShippingThreshold: 0,
        deliveryDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
        estimatedDeliveryTime: "1-2 días",
        allowsFreshProducts: true,
        isActive: true,
      },
    }),
    prisma.deliveryZoneConfig.create({
      data: {
        zoneCode: "coruna",
        zoneName: "A Coruña",
        postalCodes: ["15001", "15002", "15003", "15004", "15005", "15006"],
        deliveryCost: 2.99,
        freeShippingThreshold: 40,
        deliveryDays: ["monday", "wednesday", "friday"],
        estimatedDeliveryTime: "1-2 días",
        allowsFreshProducts: true,
        isActive: true,
      },
    }),
    prisma.deliveryZoneConfig.create({
      data: {
        zoneCode: "galicia",
        zoneName: "Resto de Galicia",
        postalCodes: [],
        deliveryCost: 4.99,
        freeShippingThreshold: 50,
        deliveryDays: ["tuesday", "thursday"],
        estimatedDeliveryTime: "2-3 días",
        allowsFreshProducts: true,
        isActive: true,
      },
    }),
    prisma.deliveryZoneConfig.create({
      data: {
        zoneCode: "espana",
        zoneName: "Resto de España",
        postalCodes: [],
        deliveryCost: 7.99,
        freeShippingThreshold: 80,
        deliveryDays: ["monday", "thursday"],
        estimatedDeliveryTime: "3-5 días",
        allowsFreshProducts: false,
        isActive: true,
      },
    }),
  ]);

  // Criar reviews de exemplo
  console.log("⭐ Criando avaliações...");

  // Primeiro criar um pedido para poder ter reviews
  const order = await prisma.order.create({
    data: {
      orderNumber: "GV-2024-000001",
      userId: customers[0].id,
      orderType: "one_time",
      status: "delivered",
      paymentStatus: "paid",
      paymentMethod: "card",
      subtotal: 19.98,
      shippingCost: 0,
      discount: 0,
      total: 19.98,
      shippingAddressId: addresses[0].id,
      deliveryZone: "santiago",
      items: {
        create: [
          {
            productId: products[0].id,
            quantity: 2,
            unitPrice: 6.99,
            subtotal: 13.98,
          },
          {
            productId: products[3].id,
            quantity: 1,
            unitPrice: 5.99,
            subtotal: 5.99,
          },
        ],
      },
    },
  });

  await Promise.all([
    prisma.review.create({
      data: {
        userId: customers[0].id,
        productId: products[0].id,
        orderId: order.id,
        rating: 5,
        title: "¡Las mejores fresas que he probado!",
        comment: "Llegaron super frescas y dulces. ¡Repetiré seguro!",
        isApproved: true,
      },
    }),
    prisma.review.create({
      data: {
        userId: customers[0].id,
        productId: products[3].id,
        orderId: order.id,
        rating: 4,
        title: "Muy buena mermelada",
        comment: "Sabor auténtico a fresa, perfecta para el desayuno.",
        isApproved: true,
      },
    }),
  ]);

  // Criar posts do blog
  console.log("📝 Criando posts do blog...");
  await Promise.all([
    prisma.blogPost.create({
      data: {
        titleEs: "La Historia de la Fresa Gallega",
        titleGl: "A Historia do Amorodo Galego",
        titleEn: "The History of Galician Strawberry",
        slug: "historia-fresa-gallega",
        excerptEs:
          "Descubre cómo las fresas se convirtieron en parte fundamental de la agricultura gallega.",
        excerptGl:
          "Descobre como os amorodos se converteron en parte fundamental da agricultura galega.",
        excerptEn:
          "Discover how strawberries became a fundamental part of Galician agriculture.",
        contentEs:
          "# La Historia de la Fresa Gallega\n\nLas fresas gallegas tienen una historia fascinante...",
        contentGl:
          "# A Historia do Amorodo Galego\n\nOs amorodos galegos teñen unha historia fascinante...",
        contentEn:
          "# The History of Galician Strawberry\n\nGalician strawberries have a fascinating history...",
        featuredImage: "/images/blog/historia-fresa.jpg",
        category: "news",
        author: "Equipo Gota Vermelha",
        readingTime: 5,
        isPublished: true,
        publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
    }),
    prisma.blogPost.create({
      data: {
        titleEs: "5 Recetas Deliciosas con Fresas",
        titleGl: "5 Receitas Deliciosas con Amorodos",
        titleEn: "5 Delicious Strawberry Recipes",
        slug: "5-recetas-fresas",
        excerptEs: "Desde tartas clásicas hasta smoothies refrescantes.",
        excerptGl: "Desde tartas clásicas ata smoothies refrescantes.",
        excerptEn: "From classic pies to refreshing smoothies.",
        contentEs:
          "# 5 Recetas Deliciosas con Fresas\n\n## 1. Tarta de Fresa Clásica\n...",
        contentGl:
          "# 5 Receitas Deliciosas con Amorodos\n\n## 1. Tarta de Amorodo Clásica\n...",
        contentEn:
          "# 5 Delicious Strawberry Recipes\n\n## 1. Classic Strawberry Pie\n...",
        featuredImage: "/images/blog/recetas-fresas.jpg",
        category: "recipe",
        author: "Chef María",
        readingTime: 8,
        isPublished: true,
        publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
    }),
    prisma.blogPost.create({
      data: {
        titleEs: "Beneficios de las Fresas para la Salud",
        titleGl: "Beneficios dos Amorodos para a Saúde",
        titleEn: "Health Benefits of Strawberries",
        slug: "beneficios-fresas-salud",
        excerptEs: "Ricas en vitamina C, antioxidantes y fibra.",
        excerptGl: "Ricas en vitamina C, antioxidantes e fibra.",
        excerptEn: "Rich in vitamin C, antioxidants and fiber.",
        contentEs:
          "# Beneficios de las Fresas para la Salud\n\nLas fresas son mucho más que una fruta deliciosa...",
        contentGl:
          "# Beneficios dos Amorodos para a Saúde\n\nOs amorodos son moito máis que unha froita deliciosa...",
        contentEn:
          "# Health Benefits of Strawberries\n\nStrawberries are much more than a delicious fruit...",
        featuredImage: "/images/blog/beneficios-fresas.jpg",
        category: "tips",
        author: "Dra. Ana Nutrición",
        readingTime: 6,
        isPublished: true,
        publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    }),
  ]);

  console.log("\n✅ Seed concluído com sucesso!");
  console.log("\n📊 Resumo:");
  console.log(
    `   - 1 Administrador criado (admin@gotavermelha.com / admin123)`,
  );
  console.log(`   - ${customers.length} Clientes de teste criados`);
  console.log(`   - ${products.length} Produtos criados`);
  console.log(`   - 3 Cupões de desconto criados`);
  console.log(`   - 4 Zonas de entrega configuradas`);
  console.log(`   - 2 Avaliações de exemplo criadas`);
  console.log(`   - 3 Posts de blog criados`);
}

main()
  .catch((e) => {
    console.error("❌ Erro durante o seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
