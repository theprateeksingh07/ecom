# NOVAIRE Atelier — Developer Platform Architecture Guide

> **Developer Reference Context**: Comprehensive platform architecture guide detailing codebase organization, service layer contracts, database schema, state management, testing protocols, and CI/CD pipelines.

---

## 1. Directory Structure

```
d:/My Projects/ecom/
├── prisma/
│   └── schema.prisma         # 14 Relational Database Entities (PostgreSQL / Prisma)
├── src/
│   ├── app/                  # Next.js 16 App Router Pages & REST API Routes
│   │   ├── api/v1/           # REST API Endpoint Controllers (Products, Orders, Reserve)
│   │   ├── campaigns/        # Seasonal Campaign Storytelling Pages
│   │   ├── gift-cards/       # Digital Voucher Portal
│   │   ├── journal/          # Editorial Series Catalog & Article Reader
│   │   ├── lookbook/         # Visual Storytelling Fullscreen Lookbook
│   │   ├── shop/             # Catalog Grid & Multi-faceted Filter System
│   │   └── layout.tsx        # Root Layout with ClientProviders
│   ├── components/           # UI Components (Button, Input, Select, Glass, Drawers)
│   ├── data/                 # Static Fallback Datasets (Products, Journal, Campaigns)
│   ├── hooks/                # Custom React Hooks (useOnlineStatus, useMagnetic)
│   ├── services/             # Modular Service Adapters (Auth, CMS, Orders, Payments, Shipping)
│   ├── store/                # Zustand State Stores (cartStore, wishlistStore, searchStore)
│   ├── styles/               # Glass & Global Stylesheets (glass.css)
│   └── utils/                # Utility Modules (formatCurrency, i18n, logger, rateLimiter)
├── .github/workflows/ci.yml  # GitHub Actions CI Build Pipeline
└── next.config.ts            # Next.js Configuration
```

---

## 2. Layered Architecture Flow

```
[ Client Request ]
       ↓
[ Proxy Middleware ] (Security Headers & Rate Limiting)
       ↓
[ App Router Handler / API Route ]
       ↓
[ Service Adapter Layer ] (Payment, Orders, CMS, Auth)
       ↓
[ Repository Layer ] (Local / PostgreSQL Prisma ORM)
       ↓
[ Database / External Provider ]
```

---

## 3. Key Engineering Guidelines
- **Strict Type-Checking**: All code written in TypeScript with zero `any` types.
- **Responsive Parity**: Verified on 320px mobile, 768px tablet, and 1440px desktop screens.
- **Accessibility (WCAG AA)**: Skip-to-content `#main-content` link, semantic HTML5 landmarks, explicit `focus-visible` rings, and reduced-motion animation overrides.
