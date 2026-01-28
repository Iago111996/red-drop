📋 DOCUMENTAÇÃO COMPLETA DO PROJETO - PLATAFORMA E-COMMERCE MORANGOS GALÍCIA
🎯 VISÃO GERAL DO PROJETO
Nome do Projeto: FresasGalicia (sugestão)
Objetivo:
Plataforma digital completa (Site + PWA) para venda de morangos semi-hidropônicos e produtos derivados na região da Galícia/A Coruña, Espanha. Sistema integrado B2C (consumidor final) e B2B (empresas/comércio).

Público-Alvo:
B2C: Consumidores finais que buscam produtos frescos, saudáveis e sustentáveis
B2B: Frutarias, padarias, restaurantes, hotéis, cafeterias
Área de Atuação:
Zona 1: A Coruña cidade (0-10km)
Zona 2: Área metropolitana (Oleiros, Culleredo, Arteixo, Cambre)
Zona 3: Galícia (Santiago, Ferrol, Lugo, Pontevedra, Vigo)
Zona 4: Resto da Espanha (produtos não perecíveis)
🛠️ STACK TECNOLÓGICA COMPLETA
FRONTEND
Framework Principal:
Next.js 15 (App Router)
- Versão: 15.x ou mais recente
- Modo: App Router (não Pages Router)
- Rendering: SSR (Server-Side Rendering) + CSR (Client-Side Rendering)
- Motivo: SEO otimizado, performance, desenvolvimento rápido
Linguagem:
TypeScript
- Versão: 5.x
- Motivo: Type safety, menos bugs, melhor DX (Developer Experience)
Estilização:
Tailwind CSS
- Versão: 3.x
- Configuração: Com dark mode (opcional)
- Plugins recomendados:
  - @tailwindcss/forms
  - @tailwindcss/typography
  - tailwindcss-animate
Biblioteca de Componentes:
shadcn/ui
- Componentes: Button, Card, Dialog, Form, Input, Select, Table, Toast, etc.
- Alternativa: NextUI, Radix UI
- Motivo: Componentes acessíveis, customizáveis, modernos
Ícones:
Lucide React
- Versão: latest
- Alternativa: Heroicons, React Icons
Gerenciamento de Estado:
Zustand
- Versão: 4.x
- Uso: Carrinho de compras, estado global da aplicação
- Alternativa: Redux Toolkit (mais complexo), Jotai (mais simples)
Formulários:
React Hook Form
- Versão: 7.x
- Validação: Zod
- Motivo: Performance, validação robusta, menos re-renders
Validação de Dados:
Zod
- Versão: 3.x
- Uso: Validação de formulários, validação de API
Requisições HTTP:
Axios ou Fetch API nativo
- Axios versão: 1.x
- Alternativa: TanStack Query (React Query) para cache e gerenciamento
Internacionalização (i18n):
next-intl
- Idiomas: Espanhol (ES), Galego (GL), Inglês (EN)
- Alternativa: next-i18next
Mapas (para delivery):
Leaflet + React-Leaflet
- Versão: Leaflet 1.9.x
- Alternativa: Google Maps API (pago após limite)
- Uso: Mostrar zonas de entrega, rastreamento
Calendário/Datas:
date-fns
- Versão: 3.x
- Uso: Formatação de datas, cálculos
- Alternativa: Day.js (mais leve)
Notificações:
React Hot Toast ou Sonner
- Uso: Feedback visual (sucesso, erro, info)
Carrossel de Imagens:
Swiper
- Versão: 11.x
- Uso: Galeria de produtos, depoimentos
Animações:
Framer Motion
- Versão: 11.x
- Uso: Transições suaves, micro-interações
BACKEND
Framework:
Next.js API Routes
- Localização: /app/api/
- Motivo: Backend integrado, mesma base de código
ORM (Object-Relational Mapping):
Prisma
- Versão: 5.x
- Banco: PostgreSQL
- Motivo: Type-safe, migrations automáticas, Prisma Studio (GUI)
- Alternativa: Drizzle ORM (mais leve)
Validação Backend:
Zod
- Uso: Validar dados recebidos nas APIs
Middleware:
Next.js Middleware
- Uso: Autenticação, proteção de rotas, redirecionamentos
Cron Jobs (tarefas agendadas):
Vercel Cron Jobs ou node-cron
- Uso: Processar assinaturas, enviar lembretes, gerar relatórios
BANCO DE DADOS
Banco Principal:
PostgreSQL (via Supabase)
- Versão: 15.x
- Plano: Free tier (500MB, 2GB bandwidth)
- Upgrade: Pro ($25/mês) quando necessário
Estrutura de Dados (Schema):
sql
Copy
-- Tabelas principais:

1. users (usuários)
   - id (UUID, PK)
   - email (unique)
   - password_hash
   - full_name
   - phone
   - user_type (enum: 'B2C', 'B2B')
   - created_at
   - updated_at

2. user_profiles (perfis detalhados)
   - id (UUID, PK)
   - user_id (FK -> users)
   - dni_nie (opcional)
   - cif (para B2B)
   - razon_social (para B2B)
   - fiscal_address (para B2B)
   - preferred_language (ES/GL/EN)
   - marketing_consent (boolean)

3. addresses (endereços)
   - id (UUID, PK)
   - user_id (FK -> users)
   - address_type (enum: 'shipping', 'billing')
   - street
   - number
   - floor_door
   - postal_code
   - city
   - province
   - country (default: 'ES')
   - is_default (boolean)

4. products (produtos)
   - id (UUID, PK)
   - sku (unique)
   - name_es
   - name_gl
   - name_en
   - description_es
   - description_gl
   - description_en
   - category (enum: 'fresh', 'frozen', 'jam', 'other')
   - price_b2c (decimal)
   - price_b2b (decimal)
   - unit (enum: '250g', '500g', '1kg', '2kg')
   - stock_quantity
   - is_active (boolean)
   - image_urls (array)
   - created_at
   - updated_at

5. orders (pedidos)
   - id (UUID, PK)
   - order_number (unique, ex: ORD-2024-00001)
   - user_id (FK -> users)
   - order_type (enum: 'one_time', 'subscription')
   - status (enum: 'pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled')
   - subtotal
   - shipping_cost
   - total
   - payment_status (enum: 'pending', 'paid', 'failed', 'refunded')
   - payment_method (enum: 'card', 'bizum', 'transfer', 'cash_on_delivery')
   - shipping_address_id (FK -> addresses)
   - delivery_date
   - delivery_time_slot (enum: 'morning', 'afternoon')
   - delivery_zone (enum: 'zone1', 'zone2', 'zone3', 'zone4')
   - notes
   - created_at
   - updated_at

6. order_items (itens do pedido)
   - id (UUID, PK)
   - order_id (FK -> orders)
   - product_id (FK -> products)
   - quantity
   - unit_price
   - subtotal

7. subscriptions (assinaturas)
   - id (UUID, PK)
   - user_id (FK -> users)
   - subscription_number (unique)
   - status (enum: 'active', 'paused', 'cancelled')
   - frequency (enum: 'weekly', 'biweekly', 'monthly')
   - delivery_day (enum: 'monday', 'tuesday', etc.)
   - delivery_time_slot
   - next_delivery_date
   - start_date
   - end_date (nullable)
   - discount_percentage
   - created_at
   - updated_at

8. subscription_items (produtos da assinatura)
   - id (UUID, PK)
   - subscription_id (FK -> subscriptions)
   - product_id (FK -> products)
   - quantity

9. payments (pagamentos)
   - id (UUID, PK)
   - order_id (FK -> orders)
   - stripe_payment_id
   - amount
   - currency (default: 'EUR')
   - status (enum: 'pending', 'succeeded', 'failed')
   - payment_method
   - created_at

10. invoices (faturas)
    - id (UUID, PK)
    - invoice_number (unique)
    - order_id (FK -> orders)
    - user_id (FK -> users)
    - issue_date
    - due_date
    - subtotal
    - tax_rate (IVA: 10% para alimentos frescos na Espanha)
    - tax_amount
    - total
    - pdf_url
    - status (enum: 'draft', 'sent', 'paid')

11. delivery_zones (zonas de entrega)
    - id (UUID, PK)
    - zone_name
    - postal_codes (array)
    - delivery_cost
    - free_shipping_threshold
    - delivery_days (array)
    - estimated_delivery_time

12. blog_posts (blog/receitas)
    - id (UUID, PK)
    - title_es
    - title_gl
    - title_en
    - slug
    - content_es
    - content_gl
    - content_en
    - featured_image
    - category (enum: 'recipe', 'sustainability', 'tips', 'news')
    - is_published (boolean)
    - published_at
    - created_at
    - updated_at

13. reviews (avaliações)
    - id (UUID, PK)
    - user_id (FK -> users)
    - product_id (FK -> products)
    - order_id (FK -> orders)
    - rating (1-5)
    - comment
    - is_approved (boolean)
    - created_at

14. loyalty_points (programa de fidelidade)
    - id (UUID, PK)
    - user_id (FK -> users)
    - points_balance
    - total_earned
    - total_spent

15. loyalty_transactions (transações de pontos)
    - id (UUID, PK)
    - user_id (FK -> users)
    - order_id (FK -> orders, nullable)
    - points_change (pode ser negativo)
    - transaction_type (enum: 'earned', 'redeemed', 'expired')
    - description
    - created_at

16. coupons (cupons de desconto)
    - id (UUID, PK)
    - code (unique)
    - discount_type (enum: 'percentage', 'fixed')
    - discount_value
    - min_purchase_amount
    - max_uses
    - current_uses
    - valid_from
    - valid_until
    - is_active (boolean)

17. notifications (notificações)
    - id (UUID, PK)
    - user_id (FK -> users)
    - type (enum: 'order_update', 'delivery', 'promotion', 'system')
    - title
    - message
    - is_read (boolean)
    - created_at

18. settings (configurações do sistema)
    - id (UUID, PK)
    - key (unique)
    - value (jsonb)
    - updated_at
AUTENTICAÇÃO E AUTORIZAÇÃO
Sistema de Auth:
Supabase Auth
- Métodos:
  - Email + Password
  - Magic Link (email sem senha)
  - OAuth: Google, Facebook, Apple
- JWT tokens
- Row Level Security (RLS) no PostgreSQL
Níveis de Acesso:
1. Guest (não autenticado)
   - Ver produtos
   - Ver blog
   - Comprar como convidado (limitado)

2. Customer B2C (autenticado)
   - Fazer pedidos
   - Gerenciar assinaturas
   - Ver histórico
   - Salvar endereços
   - Programa de fidelidade

3. Customer B2B (autenticado)
   - Tudo do B2C +
   - Preços diferenciados
   - Pedidos em volume
   - Faturas com CIF
   - Dashboard B2B

4. Admin (staff)
   - Gerenciar produtos
   - Gerenciar pedidos
   - Ver relatórios
   - Gerenciar usuários
   - Configurações do sistema
PAGAMENTOS
Gateway Principal:
Stripe
- Versão: stripe-js v2.x
- Métodos aceitos:
  - Cartões (Visa, Mastercard, Amex)
  - Bizum (via Stripe)
  - SEPA Direct Debit (para assinaturas)
  - Link (checkout rápido Stripe)

- Produtos Stripe:
  - Stripe Checkout (página de pagamento hospedada)
  - Stripe Elements (formulário customizado)
  - Stripe Billing (assinaturas recorrentes)
  - Stripe Webhooks (confirmação de pagamentos)

- Comissões:
  - Cartões europeus: 1,5% + 0,25€
  - Bizum: ~1,5% + 0,25€
  - SEPA: 0,8% (cap 5€)

- Configuração:
  - Modo test para desenvolvimento
  - Modo live para produção
  - Webhooks endpoint: /api/webhooks/stripe
Alternativa (Opcional):
Redsys (bancos espanhóis)
- Requer conta empresarial
- Integração mais complexa
- Usar apenas se banco exigir
Pagamento Contra Reembolso:
- Implementação manual
- Confirmação por email/SMS
- Pagamento ao receber
- Taxa extra: 2€
STORAGE (ARMAZENAMENTO DE ARQUIVOS)
Imagens de Produtos:
Supabase Storage
- Bucket: 'product-images'
- Tamanho máximo: 5MB por imagem
- Formatos: JPG, PNG, WebP
- Otimização: Sharp (resize automático)
- CDN: Supabase CDN (global)

Estrutura:
/product-images
  /fresh
    /morango-250g-001.webp
    /morango-500g-001.webp
  /frozen
  /jam
Imagens do Blog:
Supabase Storage
- Bucket: 'blog-images'
Faturas (PDFs):
Supabase Storage
- Bucket: 'invoices'
- Privado (apenas usuário pode acessar)
- Geração: PDFKit ou Puppeteer
Alternativa (se precisar mais espaço):
Cloudinary
- 25GB/mês grátis
- Transformações automáticas
- Otimização de imagens
HOSPEDAGEM E DEPLOY
Plataforma:
Vercel
- Plano: Hobby (grátis) para começar
- Features:
  - Deploy automático do GitHub
  - Preview deployments (cada PR)
  - SSL automático
  - CDN global (Edge Network)
  - Serverless functions
  - Analytics incluído
  - Web Vitals monitoring

- Limites Free:
  - 100GB bandwidth/mês
  - 100 deployments/dia
  - Serverless function: 100GB-Hrs

- Upgrade Pro ($20/mês):
  - 1TB bandwidth
  - Unlimited deployments
  - Password protection
  - Analytics avançado
Domínio:
Registrar em:
- Namecheap (~10€/ano .es)
- Google Domains
- Cloudflare Registrar

Sugestões:
- fresasgalicia.es
- morangosgalicia.es
- frescogalicia.es

Configuração DNS:
- Apontar para Vercel
- SSL automático (Let's Encrypt)
CI/CD (Integração Contínua):
GitHub Actions (opcional)
- Testes automáticos
- Lint
- Build
- Deploy
PWA (PROGRESSIVE WEB APP)
Configuração:
next-pwa
- Versão: 5.x
- Features:
  - Instalável (ícone na home)
  - Funciona offline (cache)
  - Push notifications
  - Add to Home Screen

Arquivos necessários:
- /public/manifest.json
- /public/sw.js (service worker)
- /public/icons/ (vários tamanhos)

Ícones necessários:
- 72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512
Push Notifications:
Web Push API + Firebase Cloud Messaging (FCM)
- Grátis
- Notificações:
  - Pedido confirmado
  - Pedido enviado
  - Pedido entregue
  - Promoções (opt-in)
  - Lembrete de assinatura
Offline Strategy:
- Cache-first: Imagens, CSS, JS
- Network-first: API calls, dados dinâmicos
- Stale-while-revalidate: Produtos, blog
EMAIL
Serviço de Email:
Resend
- Plano grátis: 100 emails/dia, 3.000/mês
- Upgrade: $20/mês (50.000 emails)

Alternativas:
- SendGrid (100 emails/dia grátis)
- Mailgun
- Amazon SES (muito barato)

Templates de Email:
- React Email (componentes React para emails)
- Mjml (responsive emails)
Tipos de Email:
Transacionais:
- Confirmação de cadastro
- Recuperação de senha
- Confirmação de pedido
- Atualização de status
- Fatura

Marketing:
- Newsletter semanal
- Promoções
- Receitas novas
- Produtos novos
Email Marketing (opcional):
Mailchimp
- 500 contatos grátis
- Automações
- Segmentação
- Analytics
SMS (OPCIONAL)
Serviço:
Twilio
- Confirmação de pedido
- Código de verificação
- Notificação de entrega

Custo:
- ~0,05€ por SMS na Espanha

Alternativa:
- Vonage (Nexmo)
- Amazon SNS
ANALYTICS E MONITORAMENTO
Analytics:
1. Vercel Analytics (grátis)
   - Web Vitals
   - Performance metrics

2. Google Analytics 4 (grátis)
   - Comportamento do usuário
   - Conversões
   - E-commerce tracking

3. Microsoft Clarity (grátis)
   - Heatmaps
   - Session recordings
   - Insights
Monitoramento de Erros:
Sentry
- Plano grátis: 5.000 eventos/mês
- Error tracking
- Performance monitoring
- Release tracking

Alternativa:
- LogRocket (session replay)
Uptime Monitoring:
UptimeRobot (grátis)
- Monitora se site está no ar
- Alertas por email
- 50 monitores grátis
SEO (OTIMIZAÇÃO PARA BUSCADORES)
Ferramentas:
1. Next.js Metadata API
   - Títulos dinâmicos
   - Meta descriptions
   - Open Graph tags
   - Twitter cards

2. next-sitemap
   - Gera sitemap.xml automático
   - robots.txt

3. Schema.org markup
   - Product schema
   - LocalBusiness schema
   - Recipe schema (blog)
   - Review schema
Estratégia SEO:
Palavras-chave alvo:
- "fresas frescas A Coruña"
- "morangos Galicia"
- "fresas ecológicas"
- "comprar fresas online"
- "mermelada de fresa artesanal"

Páginas importantes:
- Homepage: /
- Produtos: /productos
- Blog: /blog
- Sobre: /sobre-nosotros
- Contacto: /contacto
- Zonas de entrega: /zonas-entrega
SEGURANÇA
Medidas Implementadas:
1. HTTPS (SSL/TLS)
   - Automático via Vercel

2. RGPD Compliance
   - Cookie consent banner
   - Política de privacidade
   - Termos e condições
   - Direito ao esquecimento
   - Exportação de dados

3. Proteção de APIs
   - Rate limiting (limitação de requisições)
   - CORS configurado
   - Validação de inputs (Zod)
   - Sanitização de dados

4. Autenticação
   - Passwords hasheados (bcrypt)
   - JWT tokens
   - Refresh tokens
   - 2FA (opcional)

5. Pagamentos
   - PCI DSS compliant (via Stripe)
   - Nunca armazenar dados de cartão

6. Headers de Segurança
   - Content Security Policy
   - X-Frame-Options
   - X-Content-Type-Options
   - Referrer-Policy
Backup:
Supabase
- Backup automático diário (plano Pro)
- Point-in-time recovery

Alternativa:
- Backup manual via pg_dump
- Armazenar em S3/Backblaze
🎨 FUNCIONALIDADES DETALHADAS
1. HOMEPAGE (LANDING PAGE)
Seções:
1. Hero Section
   - Título impactante
   - Subtítulo
   - CTA principal: "Comprar Agora"
   - Imagem/vídeo de fundo (estufa, morangos)

2. Proposta de Valor
   - 3-4 cards com benefícios:
     * Frescos (colhidos no dia)
     * Sustentáveis (semi-hidropônico)
     * Entrega rápida (24h)
     * Km 0 (local)

3. Produtos em Destaque
   - Carrossel com 4-6 produtos
   - Preço, imagem, botão "Adicionar"

4. Como Funciona
   - 3 passos:
     1. Escolha seus produtos
     2. Selecione entrega
     3. Receba em casa

5. Assinaturas
   - Explicação do modelo
   - Benefícios (desconto, comodidade)
   - CTA: "Assinar Agora"

6. Depoimentos
   - 3-4 reviews de clientes
   - Fotos, nome, avaliação

7. Blog/Receitas
   - Últimos 3 posts
   - Link para blog completo

8. Instagram Feed
   - Últimas 6 fotos do Instagram
   - Link para perfil

9. Newsletter
   - Formulário de inscrição
   - Incentivo (desconto primeira compra)

10. Footer
    - Links importantes
    - Redes sociais
    - Contato
    - Selos de confiança
2. CATÁLOGO DE PRODUTOS
Funcionalidades:
1. Filtros
   - Categoria (fresco, congelado, geleia)
   - Preço (range slider)
   - Tamanho (250g, 500g, 1kg, 2kg)
   - Disponibilidade (em stock)

2. Ordenação
   - Mais vendidos
   - Menor preço
   - Maior preço
   - Novidades
   - A-Z

3. Grid de Produtos
   - Card com:
     * Imagem
     * Nome
     * Preço (B2C/B2B diferenciado)
     * Badge (novo, promoção, esgotado)
     * Botão "Adicionar ao carrinho"
     * Ícone favorito

4. Paginação
   - 12/24/48 produtos por página
   - Infinite scroll (opcional)

5. Busca
   - Barra de busca com autocomplete
   - Busca por nome, categoria, descrição
3. PÁGINA DE PRODUTO
Elementos:
1. Galeria de Imagens
   - Imagem principal
   - Thumbnails (4-6 imagens)
   - Zoom ao passar mouse
   - Lightbox ao clicar

2. Informações Principais
   - Nome do produto
   - SKU
   - Preço (com/sem desconto)
   - Avaliação (estrelas + número de reviews)
   - Disponibilidade
   - Descrição curta

3. Seleção de Variantes
   - Tamanho (se aplicável)
   - Quantidade (input numérico)

4. Botões de Ação
   - Adicionar ao carrinho (principal)
   - Comprar agora (checkout direto)
   - Adicionar aos favoritos

5. Abas de Informação
   - Descrição detalhada
   - Informação nutricional
   - Origem e cultivo
   - Avaliações de clientes

6. Produtos Relacionados
   - "Você também pode gostar"
   - 4 produtos similares

7. FAQ do Produto
   - Perguntas comuns
   - Accordion
4. CARRINHO DE COMPRAS
Funcionalidades:
1. Lista de Itens
   - Imagem miniatura
   - Nome
   - Preço unitário
   - Quantidade (editar)
   - Subtotal
   - Botão remover

2. Resumo do Pedido
   - Subtotal
   - Frete (calculado por CEP)
   - Desconto (se cupom aplicado)
   - Total

3. Cupom de Desconto
   - Campo para inserir código
   - Validação
   - Feedback visual

4. Botões
   - Continuar comprando
   - Finalizar compra

5. Carrinho Vazio
   - Mensagem amigável
   - Sugestões de produtos
   - CTA para catálogo

6. Mini Carrinho (sidebar)
   - Ícone com contador
   - Dropdown com resumo
   - Acesso rápido
5. CHECKOUT (FINALIZAÇÃO)
Etapas:
Etapa 1: Identificação
- Login (se já tem conta)
- Cadastro rápido
- Continuar como convidado
- Login social (Google, Facebook)

Etapa 2: Endereço de Entrega
- Selecionar endereço salvo
- Adicionar novo endereço
- Campos:
  * Nome completo
  * Telefone
  * Rua
  * Número
  * Andar/Porta
  * Código Postal
  * Cidade
  * Província
  * Notas de entrega (opcional)

Etapa 3: Data e Horário
- Calendário com datas disponíveis
- Seleção de turno (manhã/tarde)
- Zona de entrega (automático por CEP)
- Custo de frete

Etapa 4: Pagamento
- Método de pagamento:
  * Cartão de crédito/débito
  * Bizum
  * Transferência bancária (B2B)
  * Contra reembolso (+2€)
- Formulário Stripe Elements
- Checkbox: Salvar cartão (opcional)

Etapa 5: Revisão
- Resumo completo:
  * Produtos
  * Endereço
  * Data/horário
  * Pagamento
  * Total
- Checkbox: Aceitar termos e condições
- Botão: "Confirmar Pedido"

Etapa 6: Confirmação
- Mensagem de sucesso
- Número do pedido
- Resumo
- Email de confirmação enviado
- Botões:
  * Ver pedido
  * Continuar comprando
6. SISTEMA DE ASSINATURAS
Página de Assinaturas:
1. Planos Disponíveis
   - Semanal (4 entregas/mês)
   - Quinzenal (2 entregas/mês)
   - Mensal (1 entrega/mês)

2. Configuração da Assinatura
   - Selecionar produtos
   - Quantidade de cada
   - Dia da semana preferido
   - Horário (manhã/tarde)
   - Data de início

3. Benefícios
   - Desconto (10-15%)
   - Prioridade na entrega
   - Produtos exclusivos
   - Flexibilidade (pausar, cancelar)

4. Preço
   - Cálculo automático
   - Comparação com compra avulsa
   - Economia mensal

5. Checkout
   - Similar ao checkout normal
   - Pagamento recorrente (SEPA)
Gestão de Assinatura (Painel do Cliente):
1. Status
   - Ativa/Pausada/Cancelada
   - Próxima entrega (data/hora)

2. Ações
   - Pausar (até 3 meses)
   - Retomar
   - Cancelar
   - Pular próxima entrega

3. Editar
   - Produtos (adicionar/remover)
   - Quantidade
   - Dia da semana
   - Horário
   - Endereço

4. Histórico
   - Entregas passadas
   - Faturas
7. ÁREA B2B (EMPRESAS)
Cadastro B2B:
Campos adicionais:
- Razón social
- CIF
- Endereço fiscal
- Tipo de negócio (frutaria, padaria, restaurante, etc.)
- Volume mensal estimado
- Referência comercial (opcional)

Aprovação:
- Cadastro entra em análise
- Admin aprova/rejeita
- Email de confirmação
Dashboard B2B:
1. Visão Geral
   - Pedidos do mês
   - Gasto total
   - Próximas entregas
   - Faturas pendentes

2. Catálogo B2B
   - Preços diferenciados
   - Embalagens maiores
   - Produtos exclusivos

3. Pedidos Rápidos
   - Template de pedido recorrente
   - Reordenar pedido anterior
   - Upload de lista (CSV)

4. Entregas Programadas
   - Calendário de entregas
   - Editar datas
   - Frequência personalizada

5. Faturas
   - Listar todas
   - Download PDF
   - Status de pagamento
   - Histórico

6. Relatórios
   - Gasto mensal
   - Produtos mais comprados
   - Exportar dados (Excel)
8. PAINEL DO CLIENTE (B2C)
Seções:
1. Dashboard
   - Bem-vindo, [Nome]
   - Resumo de atividade
   - Próxima entrega (se assinatura)
   - Pontos de fidelidade

2. Meus Pedidos
   - Lista de pedidos
   - Filtros (status, data)
   - Detalhes do pedido
   - Rastreamento
   - Avaliar pedido

3. Assinaturas
   - Assinaturas ativas
   - Gerenciar
   - Histórico

4. Endereços
   - Listar endereços salvos
   - Adicionar novo
   - Editar
   - Excluir
   - Definir padrão

5. Métodos de Pagamento
   - Cartões salvos
   - Adicionar novo
   - Remover

6. Programa de Fidelidade
   - Saldo de pontos
   - Histórico de transações
   - Como ganhar pontos
   - Resgatar pontos

7. Favoritos
   - Produtos salvos
   - Adicionar ao carrinho

8. Perfil
   - Dados pessoais
   - Email
   - Telefone
   - Senha
   - Preferências de idioma
   - Preferências de comunicação

9. Notificações
   - Lista de notificações
   - Marcar como lida
   - Configurações de notificações
9. PAINEL ADMINISTRATIVO
Módulos:
1. Dashboard
   - KPIs principais:
     * Vendas do dia/semana/mês
     * Pedidos pendentes
     * Novos clientes
     * Taxa de conversão
   - Gráficos:
     * Vendas ao longo do tempo
     * Produtos mais vendidos
     * Zonas de entrega

2. Gestão de Produtos
   - Listar produtos
   - Adicionar novo
   - Editar
   - Desativar/Ativar
   - Gestão de stock
   - Upload de imagens
   - Categorias

3. Gestão de Pedidos
   - Listar pedidos
   - Filtros (status, data, zona)
   - Detalhes do pedido
   - Atualizar status
   - Imprimir etiqueta de envio
   - Cancelar pedido
   - Reembolso

4. Gestão de Assinaturas
   - Listar assinaturas
   - Detalhes
   - Pausar/Cancelar
   - Processar cobranças

5. Gestão de Clientes
   - Listar clientes (B2C/B2B)
   - Detalhes do cliente
   - Histórico de pedidos
   - Editar dados
   - Desativar conta

6. Gestão de Entregas
   - Rotas de entrega
   - Agrupar por zona
   - Imprimir lista de entregas
   - Marcar como entregue

7. Gestão de Cupons
   - Listar cupons
   - Criar novo
   - Editar
   - Desativar
   - Estatísticas de uso

8. Gestão de Blog
   - Listar posts
   - Criar novo
   - Editar
   - Publicar/Despublicar
   - Categorias

9. Gestão de Avaliações
   - Listar avaliações
   - Aprovar/Rejeitar
   - Responder

10. Relatórios
    - Vendas por período
    - Produtos mais vendidos
    - Clientes mais ativos
    - Zonas de entrega
    - Exportar (Excel, PDF)

11. Configurações
    - Informações da empresa
    - Zonas de entrega
    - Custos de frete
    - Impostos
    - Emails transacionais
    - Integrações (Stripe, etc.)
    - Usuários admin
10. BLOG/RECEITAS
Funcionalidades:
1. Listagem de Posts
   - Grid de cards
   - Imagem destacada
   - Título
   - Resumo
   - Data
   - Categoria
   - Tempo de leitura

2. Filtros
   - Por categoria
   - Por data
   - Busca

3. Página do Post
   - Título
   - Imagem destacada
   - Data e autor
   - Conteúdo (rich text)
   - Ingredientes (se receita)
   - Modo de preparo
   - Tempo de preparo
   - Dificuldade
   - Compartilhar (redes sociais)
   - Posts relacionados

4. Comentários (opcional)
   - Sistema de comentários
   - Moderação

5. Newsletter
   - CTA para inscrição
11. PROGRAMA DE FIDELIDADE
Mecânica:
Ganhar Pontos:
- 1 ponto = 1€ gasto
- Cadastro: 100 pontos bônus
- Primeira compra: 50 pontos bônus
- Avaliação de produto: 10 pontos
- Indicação de amigo: 50 pontos (ambos)
- Aniversário: 100 pontos

Resgatar Pontos:
- 100 pontos = 5€ desconto
- 200 pontos = 10€ desconto
- 500 pontos = 30€ desconto
- Produtos exclusivos

Níveis (opcional):
- Bronze (0-500 pontos): 1x pontos
- Prata (501-1500 pontos): 1,5x pontos
- Ouro (1501+ pontos): 2x pontos + frete grátis
12. SISTEMA DE NOTIFICAÇÕES
Tipos:
Push Notifications (PWA):
- Pedido confirmado
- Pedido em preparação
- Pedido enviado
- Pedido entregue
- Promoção especial
- Novo post no blog
- Lembrete de assinatura

Email:
- Confirmação de cadastro
- Recuperação de senha
- Confirmação de pedido
- Atualização de status
- Fatura
- Newsletter
- Carrinho abandonado (24h depois)

SMS (opcional):
- Código de verificação
- Pedido a caminho
- Pedido entregue
13. SISTEMA DE AVALIAÇÕES
Funcionalidades:
1. Avaliar Produto
   - Estrelas (1-5)
   - Comentário (opcional)
   - Upload de fotos (opcional)
   - Apenas clientes que compraram

2. Moderação
   - Admin aprova antes de publicar
   - Filtro de palavras impróprias

3. Exibição
   - Média de avaliações
   - Número total
   - Distribuição (5★: X, 4★: Y, etc.)
   - Filtrar por estrelas
   - Ordenar (mais recentes, mais úteis)

4. Resposta do Vendedor
   - Admin pode responder avaliações
14. RASTREAMENTO DE PEDIDOS
Funcionalidades:
Status do Pedido:
1. Pendente (aguardando pagamento)
2. Confirmado (pagamento aprovado)
3. Em preparação (separando produtos)
4. Enviado (saiu para entrega)
5. Entregue
6. Cancelado

Timeline Visual:
- Ícones para cada etapa
- Data/hora de cada mudança
- Estimativa de entrega

Notificações:
- Email a cada mudança de status
- Push notification (PWA)
- SMS (opcional)

Rastreamento em Tempo Real (futuro):
- Integração com GPS do entregador
- Mapa mostrando localização
15. SISTEMA DE CUPONS
Tipos:
1. Percentual
   - Ex: 10% de desconto

2. Valor Fixo
   - Ex: 5€ de desconto

3. Frete Grátis

4. Produto Grátis
   - Ex: Geleia grátis acima de 20€

Regras:
- Valor mínimo de compra
- Válido para categorias específicas
- Válido para primeiros clientes
- Válido para B2C ou B2B
- Limite de usos (total e por usuário)
- Data de validade
- Código único ou genérico
16. ZONAS DE ENTREGA
Configuração:
Zona 1 - A Coruña Cidade:
- Códigos postais: 15001-15011
- Custo: Grátis acima de 15€, senão 2€
- Dias: Segunda a Sábado
- Prazo: 24h

Zona 2 - Área Metropolitana:
- Códigos postais: 15100-15179 (Oleiros), 15189-15195 (Culleredo), etc.
- Custo: Grátis acima de 25€, senão 3€
- Dias: Terça, Quinta, Sábado
- Prazo: 24-48h

Zona 3 - Galícia:
- Códigos postais: 15xxx, 27xxx, 32xxx, 36xxx
- Custo: Calculado por peso (5-10€)
- Dias: Quarta e Sexta
- Prazo: 48-72h
- Apenas produtos não perecíveis

Zona 4 - Resto da Espanha:
- Custo: Calculado por peso (8-15€)
- Prazo: 3-5 dias
- Apenas geleia e congelados
17. MULTI-IDIOMA
Idiomas:
1. Español (ES) - Principal
2. Galego (GL) - Importante para Galícia
3. English (EN) - Turistas e expatriados

Implementação:
- next-intl
- Seletor de idioma no header
- Detectar idioma do navegador
- Salvar preferência do usuário
- URLs: /es/, /gl/, /en/

Conteúdo Traduzido:
- Interface completa
- Produtos (nome, descrição)
- Blog posts
- Emails
- Notificações
18. SEO E MARKETING
On-Page SEO:
- Títulos otimizados (H1, H2, H3)
- Meta descriptions únicas
- URLs amigáveis (/productos/fresas-frescas-500g)
- Alt text em imagens
- Schema markup (Product, LocalBusiness, Recipe)
- Sitemap.xml
- robots.txt
- Canonical URLs
- Open Graph tags (Facebook)
- Twitter Cards
Blog para SEO:
Tópicos:
- "10 receitas com morangos frescos"
- "Benefícios dos morangos para a saúde"
- "Como conservar morangos frescos"
- "Diferença entre morangos hidropônicos e tradicionais"
- "Morangos da Galícia: por que são especiais"

Frequência: 1-2 posts/semana
Google Business Profile:
- Criar perfil
- Fotos da estufa
- Horário de atendimento
- Link para site
- Avaliações
19. INTEGRAÇÕES FUTURAS
Possíveis Integrações:
1. WhatsApp Business API
   - Atendimento ao cliente
   - Notificações de pedido
   - Suporte

2. Instagram Shopping
   - Vender direto do Instagram
   - Tag de produtos em posts

3. Google Shopping
   - Feed de produtos
   - Anúncios de produtos

4. ERP (futuro)
   - Gestão de estoque avançada
   - Contabilidade

5. CRM (futuro)
   - Gestão de relacionamento
   - Automação de marketing

6. Transportadoras
   - API SEUR, MRW, Correos
   - Rastreamento automático
📱 ESPECIFICAÇÕES DO PWA
Manifest.json:
json
Copy
{
  "name": "FresasGalicia - Morangos Frescos",
  "short_name": "FresasGalicia",
  "description": "Morangos frescos semi-hidropônicos entregues na sua casa",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#dc2626",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icons/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-96x96.png",
      "sizes": "96x96",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-128x128.png",
      "sizes": "128x128",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-144x144.png",
      "sizes": "144x144",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-152x152.png",
      "sizes": "152x152",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-384x384.png",
      "sizes": "384x384",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["food", "shopping"],
  "lang": "es",
  "dir": "ltr"
}
Service Worker Strategy:
javascript
Copy
// Cache Strategy
- Static assets (CSS, JS, fonts): Cache First
- Images: Cache First com fallback
- API calls: Network First com cache fallback
- Produtos: Stale While Revalidate
- Homepage: Network First

// Offline Page
- Página customizada quando offline
- Mostrar produtos em cache
- Mensagem amigável
🎨 DESIGN E UX
Paleta de Cores Sugerida:
Primária: #dc2626 (vermelho morango)
Secundária: #16a34a (verde folhas)
Neutra: #f3f4f6 (cinza claro)
Texto: #1f2937 (cinza escuro)
Sucesso: #10b981 (verde)
Erro: #ef4444 (vermelho)
Aviso: #f59e0b (laranja)
Info: #3b82f6 (azul)
Tipografia:
Headings: Inter, Poppins ou Montserrat
Body: Inter ou System UI
Tamanhos:
- H1: 2.5rem (40px)
- H2: 2rem (32px)
- H3: 1.5rem (24px)
- Body: 1rem (16px)
- Small: 0.875rem (14px)
Componentes UI:
- Botões: Arredondados (rounded-lg)
- Cards: Sombra suave, bordas arredondadas
- Inputs: Bordas definidas, focus state claro
- Modals: Overlay escuro, animação suave
- Toasts: Canto superior direito, auto-dismiss
Responsividade:
Breakpoints (Tailwind):
- sm: 640px (mobile landscape)
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (desktop large)
- 2xl: 1536px (desktop XL)

Mobile First:
- Design pensado primeiro para mobile
- Progressive enhancement para desktop
📊 MÉTRICAS E KPIs
Métricas de Negócio:
1. Vendas
   - Receita total
   - Ticket médio
   - Vendas por canal (B2C/B2B)
   - Vendas por produto

2. Clientes
   - Novos clientes
   - Clientes recorrentes
   - Taxa de retenção
   - Lifetime Value (LTV)
   - Churn rate (assinaturas)

3. Pedidos
   - Número de pedidos
   - Taxa de conversão
   - Carrinho abandonado
   - Tempo médio de checkout

4. Marketing
   - Custo de Aquisição (CAC)
   - ROI de campanhas
   - Taxa de abertura de emails
   - Taxa de clique (CTR)
Métricas Técnicas:
1. Performance
   - Lighthouse Score (>90)
   - Core Web Vitals:
     * LCP (Largest Contentful Paint) < 2.5s
     * FID (First Input Delay) < 100ms
     * CLS (Cumulative Layout Shift) < 0.1
   - Time to First Byte (TTFB) < 600ms

2. Disponibilidade
   - Uptime > 99.9%
   - Tempo de resposta da API < 200ms

3. Erros
   - Taxa de erro < 1%
   - Erros críticos: 0

4. SEO
   - Posição no Google (palavras-chave alvo)
   - Tráfego orgânico
   - Taxa de rejeição < 50%
🚀 ROADMAP DE DESENVOLVIMENTO
Fase 1 - MVP (4-6 semanas):
✅ Setup do projeto (Next.js + Tailwind)
✅ Configuração Supabase
✅ Autenticação básica
✅ Catálogo de produtos
✅ Carrinho de compras
✅ Checkout simples
✅ Integração Stripe
✅ Painel do cliente básico
✅ Painel admin básico
✅ Deploy Vercel
Fase 2 - Funcionalidades Essenciais (4-6 semanas):
✅ Sistema de assinaturas
✅ Área B2B
✅ Zonas de entrega
✅ Cálculo de frete
✅ Sistema de cupons
✅ Emails transacionais
✅ Multi-idioma (ES/GL/EN)
✅ Blog/Receitas
✅ PWA (manifest + service worker)
Fase 3 - Otimizações (2-4 semanas):
✅ Push notifications
✅ Programa de fidelidade
✅ Sistema de avaliações
✅ Rastreamento de pedidos
✅ SEO avançado
✅ Analytics
✅ Otimização de performance
✅ Testes
Fase 4 - Crescimento (contínuo):
✅ Instagram Shopping
✅ WhatsApp Business
✅ Google Shopping
✅ App nativo (React Native)
✅ Integrações ERP/CRM
✅ Automações de marketing
✅ Expansão de funcionalidades
🔐 CONFORMIDADE LEGAL (ESPANHA/UE)
RGPD (GDPR):
Obrigatório:
- Política de Privacidade
- Termos e Condições
- Cookie Consent Banner
- Direito ao esquecimento
- Direito à portabilidade
- Consentimento explícito (opt-in)
- DPO (se >250 funcionários)

Implementação:
- Banner de cookies (Cookiebot, OneTrust)
- Checkbox de consentimento em formulários
- Página de privacidade detalhada
- Funcionalidade de exportar/deletar dados
LSSI (Ley de Servicios de la Sociedad de la Información):
Obrigatório:
- Aviso Legal
- Informações da empresa:
  * Razón social
  * CIF
  * Endereço
  * Email de contato
  * Registro mercantil (se aplicável)
Lei de Consumidores:
Obrigatório:
- Direito de devolução (14 dias)
- Informações claras sobre produtos
- Preços com impostos incluídos
- Custos de envio transparentes
- Política de devolução
Faturas:
Obrigatório:
- Número sequencial
- Data de emissão
- Dados do vendedor (CIF, endereço)
- Dados do comprador (se solicitar)
- Descrição dos produtos
- Base imponível
- IVA (10% para alimentos frescos)
- Total
📞 SUPORTE E ATENDIMENTO
Canais:
1. Email
   - contato@fresasgalicia.es
   - Tempo de resposta: 24h

2. Telefone
   - +34 XXX XXX XXX
   - Horário: 9h-18h (Segunda a Sexta)

3. WhatsApp (futuro)
   - Atendimento rápido
   - Chatbot para perguntas comuns

4. Chat ao vivo (futuro)
   - Tawk.to ou Crisp (grátis)
   - Horário comercial

5. FAQ
   - Página com perguntas frequentes
   - Busca
Perguntas Frequentes (FAQ):
- Como funciona a entrega?
- Quais zonas vocês atendem?
- Posso cancelar minha assinatura?
- Como faço para devolver um produto?
- Vocês emitem fatura?
- Qual o prazo de entrega?
- Como rastreio meu pedido?
- Quais formas de pagamento aceitam?
- Os morangos são orgânicos?
- Como conservar os morangos?
🧪 TESTES
Tipos de Testes:
1. Testes Unitários
   - Jest + React Testing Library
   - Testar componentes isolados
   - Testar funções utilitárias

2. Testes de Integração
   - Testar fluxos completos
   - Testar APIs

3. Testes E2E (End-to-End)
   - Playwright ou Cypress
   - Testar jornadas do usuário:
     * Cadastro
     * Compra
     * Assinatura
     * Checkout

4. Testes de Performance
   - Lighthouse CI
   - Web Vitals
   - Load testing (K6, Artillery)

5. Testes de Segurança
   - OWASP ZAP
   - Snyk (vulnerabilidades)
📦 ESTRUTURA DE PASTAS (SUGERIDA)
/
├── app/
│   ├── [locale]/              # Rotas por idioma
│   │   ├── (auth)/            # Grupo de rotas de autenticação
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── (shop)/            # Grupo de rotas da loja
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── productos/
│   │   │   ├── producto/[slug]/
│   │   │   ├── carrito/
│   │   │   ├── checkout/
│   │   │   └── assinaturas/
│   │   ├── (account)/         # Grupo de rotas da conta
│   │   │   ├── perfil/
│   │   │   ├── pedidos/
│   │   │   ├── assinaturas/
│   │   │   └── favoritos/
│   │   ├── (b2b)/             # Grupo de rotas B2B
│   │   │   └── dashboard/
│   │   ├── (admin)/           # Grupo de rotas admin
│   │   │   └── admin/
│   │   ├── blog/
│   │   ├── sobre/
│   │   └── contacto/
│   ├── api/                   # API Routes
│   │   ├── auth/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── subscriptions/
│   │   ├── payments/
│   │   └── webhooks/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                    # Componentes shadcn/ui
│   ├── layout/                # Header, Footer, etc.
│   ├── products/              # Componentes de produtos
│   ├── cart/                  # Componentes do carrinho
│   ├── checkout/              # Componentes do checkout
│   └── admin/                 # Componentes admin
├── lib/
│   ├── prisma.ts              # Cliente Prisma
│   ├── supabase.ts            # Cliente Supabase
│   ├── stripe.ts              # Cliente Stripe
│   └── utils.ts               # Funções utilitárias
├── hooks/                     # Custom hooks
├── store/                     # Zustand stores
├── types/                     # TypeScript types
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── public/
│   ├── icons/                 # Ícones PWA
│   ├── images/
│   └── manifest.json
├── messages/                  # Traduções (next-intl)
│   ├── es.json
│   ├── gl.json
│   └── en.json
├── .env.local                 # Variáveis de ambiente
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
🔑 VARIÁVEIS DE AMBIENTE
bash
Copy
# .env.local

# App
NEXT_PUBLIC_APP_URL=https://fresasgalicia.es
NEXT_PUBLIC_APP_NAME="FresasGalicia"

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx

# Database
DATABASE_URL=postgresql://xxx

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Email (Resend)
RESEND_API_KEY=re_xxx
RESEND_FROM_EMAIL=noreply@fresasgalicia.es

# SMS (Twilio) - Opcional
TWILIO_ACCOUNT_SID=xxx
TWILIO_AUTH_TOKEN=xxx
TWILIO_PHONE_NUMBER=+34xxx

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Sentry (Opcional)
SENTRY_DSN=xxx

# Push Notifications (FCM)
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx

# Admin
ADMIN_EMAIL=admin@fresasgalicia.es