# SaaS de Agendamento com Next.js + NestJS + Stripe + Planos de Assinatura

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![NestJS](https://img.shields.io/badge/NestJS-10-red?logo=nestjs)](https://nestjs.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql)](https://postgresql.org)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-purple?logo=stripe)](https://stripe.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)](https://prisma.io)

Projeto prático do curso **SaaS de Agendamento com Next.js + NestJS + Stripe** da DestinoDev.

🔗 **Curso completo:** https://destinodev.com/cursos/saas-agendamento-nextjs-nestjs-stripe

---

## O que você vai construir

Um SaaS de agendamento completo estilo Calendly, com:

- **Multi-tenancy**: múltiplas organizações com isolamento total de dados
- **Autenticação JWT** com Refresh Token e roles (ADMIN/PROVIDER)
- **Gestão de serviços** com disponibilidade configurável por dia e horário
- **Algoritmo de disponibilidade** em tempo real (anti race condition)
- **Agendamento público** — clientes agendam sem criar conta
- **Planos via Stripe**: Free (5/mês), Pro (R$97/mês), Enterprise (R$297/mês)
- **Webhooks Stripe** para sincronização automática de assinaturas
- **Dashboard completo** com calendário react-big-calendar
- **Emails automáticos** de confirmação e cancelamento
- **Deploy profissional**: Railway (NestJS) + Vercel (Next.js)

---

## Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 14 (App Router) + Tailwind CSS |
| Auth Frontend | NextAuth.js v5 |
| Backend | NestJS 10 + TypeScript |
| ORM | Prisma 5 + PostgreSQL 16 |
| Pagamentos | Stripe (assinaturas recorrentes) |
| Email | Nodemailer (Gmail / Mailtrap) |
| Deploy Backend | Railway |
| Deploy Frontend | Vercel |
| Monitoramento | Sentry |

---

## Pré-requisitos

- **Node.js** 20+ ([nvm](https://github.com/nvm-sh/nvm) recomendado)
- **pnpm** 8+ (`npm install -g pnpm`)
- **Docker Desktop** (para PostgreSQL local)
- **Conta Stripe** (gratuita — modo teste)
- **Stripe CLI** ([instalação](https://stripe.com/docs/stripe-cli))
- **VS Code** com extensões: ESLint, Prettier, Prisma

---

## Instalação e Execução Local

### 1. Clonar e instalar dependências

```bash
git clone https://github.com/seu-usuario/saas-agendamento.git
cd saas-agendamento
pnpm install
```

### 2. Subir o PostgreSQL com Docker

```bash
docker run --name saas-agendamento-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=saas_agendamento \
  -p 5432:5432 \
  -d postgres:16
```

### 3. Configurar variáveis de ambiente

```bash
# Backend
cp apps/api/.env.example apps/api/.env
# Edite apps/api/.env com suas credenciais

# Frontend
cp apps/web/.env.example apps/web/.env.local
# Edite apps/web/.env.local com suas credenciais
```

### 4. Rodar migrations do Prisma

```bash
cd apps/api
pnpx prisma migrate dev --name init
pnpx prisma generate
```

### 5. Iniciar em desenvolvimento

```bash
# Na raiz do projeto (sobe frontend e backend em paralelo)
pnpm dev

# Ou individualmente:
cd apps/api && pnpm dev    # http://localhost:3001
cd apps/web && pnpm dev    # http://localhost:3000
```

### 6. Configurar Stripe webhooks localmente

```bash
# Em outro terminal
stripe login
stripe listen --forward-to localhost:3001/api/webhooks/stripe
# Cole o whsec_... em apps/api/.env como STRIPE_WEBHOOK_SECRET
```

---

## Variáveis de Ambiente

### Backend (`apps/api/.env`)

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | URL do PostgreSQL |
| `JWT_SECRET` | Chave secreta para Access Token (min. 32 chars) |
| `JWT_REFRESH_SECRET` | Chave secreta para Refresh Token |
| `STRIPE_SECRET_KEY` | Chave secreta do Stripe (`sk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | Secret do webhook Stripe (`whsec_...`) |
| `STRIPE_PRO_PRICE_ID` | Price ID do plano Pro no Stripe |
| `STRIPE_ENTERPRISE_PRICE_ID` | Price ID do plano Enterprise |
| `NODEMAILER_USER` | Email Gmail para envio |
| `NODEMAILER_PASS` | App Password do Gmail |
| `FRONTEND_URL` | URL do frontend (para CORS) |
| `PORT` | Porta da API (padrão: 3001) |

### Frontend (`apps/web/.env.local`)

| Variável | Descrição |
|----------|-----------|
| `NEXTAUTH_URL` | URL da aplicação |
| `NEXTAUTH_SECRET` | Secret do NextAuth (32 chars) |
| `API_URL` | URL da API (server-side) |
| `NEXT_PUBLIC_API_URL` | URL da API (client-side) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Chave pública do Stripe (`pk_test_...`) |

---

## Estrutura do Projeto

```
saas-agendamento/
├── apps/
│   ├── api/                    ← NestJS Backend
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   │   ├── auth/       ← Autenticação JWT + Refresh
│   │   │   │   ├── organizations/ ← Multi-tenancy
│   │   │   │   ├── services/   ← Serviços e Disponibilidade
│   │   │   │   ├── appointments/ ← Agendamentos
│   │   │   │   ├── stripe/     ← Checkout + Webhooks
│   │   │   │   └── email/      ← Nodemailer
│   │   │   └── common/
│   │   │       ├── guards/     ← JwtAuth, Roles, Organization
│   │   │       └── decorators/ ← @CurrentUser, @Roles, @Public
│   │   └── prisma/
│   │       └── schema.prisma   ← Schema completo do banco
│   └── web/                    ← Next.js Frontend
│       └── src/
│           ├── app/
│           │   ├── (auth)/     ← Login, Registro
│           │   ├── (dashboard)/ ← Dashboard (autenticado)
│           │   ├── booking/    ← Páginas públicas de agendamento
│           │   └── pricing/    ← Página de planos
│           ├── components/     ← Componentes reutilizáveis
│           └── lib/            ← API client, NextAuth config
└── packages/
    └── shared/                 ← Tipos TypeScript compartilhados
```

---

## Planos e Limites

| Feature | Free | Pro (R$97/mês) | Enterprise (R$297/mês) |
|---------|------|----------------|------------------------|
| Agendamentos/mês | 5 | Ilimitado | Ilimitado |
| Serviços | 1 | 10 | Ilimitado |
| Usuários | 1 | 3 | Ilimitado |
| Email de confirmação | ❌ | ✅ | ✅ |
| Relatórios avançados | ❌ | ❌ | ✅ |

---

## Deploy em Produção

### Backend → Railway

1. Crie um projeto no [Railway](https://railway.app)
2. Conecte o repositório GitHub (root: `apps/api`)
3. Adicione o plugin PostgreSQL
4. Configure as variáveis de ambiente
5. Build: `pnpm install && pnpm build`
6. Start: `pnpm migrate:deploy && pnpm start:prod`

### Frontend → Vercel

1. Importe o repositório no [Vercel](https://vercel.com)
2. Root directory: `apps/web`
3. Configure as variáveis de ambiente
4. Deploy automático em cada push!

### Webhook Stripe em Produção

No Stripe Dashboard → Developers → Webhooks:
- Endpoint: `https://sua-api.up.railway.app/api/webhooks/stripe`
- Eventos: `checkout.session.completed`, `customer.subscription.deleted`

---

## Comandos Úteis

```bash
# Visualizar banco de dados
pnpx prisma studio

# Gerar cliente Prisma após mudanças no schema
pnpx prisma generate

# Criar nova migration
pnpx prisma migrate dev --name nome-da-migration

# Triggerar eventos Stripe localmente
stripe trigger checkout.session.completed

# Build de produção
pnpm build
```

---

## 📚 Curso Completo

Este projeto é parte do curso **SaaS de Agendamento com Next.js + NestJS + Stripe + Planos de Assinatura** da DestinoDev.

No curso você aprende passo a passo como construir cada parte deste projeto, com explicações detalhadas e código comentado.

**Acesse em:** https://destinodev.com/cursos/saas-agendamento-nextjs-nestjs-stripe

---

Desenvolvido com ❤️ pela [DestinoDev](https://destinodev.com)
