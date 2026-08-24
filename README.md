# NOVA TOPUP — MLBB Diamond Storefront

This repository contains a polished **frontend prototype** for a verification-first Mobile Legends: Bang Bang diamond top-up experience intended for Indian customers. The implementation prioritizes visual trust signals, explicit account review, responsive product selection, order-tracking UX, and clear privacy microcopy.

## Included experience

The current build provides a premium NOVA TOPUP landing page, a guided Player ID and Zone ID input flow, a simulated account-validation state, catalog preview tabs for diamonds and passes, product selection, a Player ID tutorial modal, game catalog filtering, an order-tracking preview, and a help center. All displayed pricing and validation outcomes are explicitly labelled as previews.

## Safety boundary

This project intentionally does **not** process payments, call suppliers, store customer data, or collect account credentials. A real deployment needs a server-side integration layer for authorized supplier catalog data, player validation, price calculation, payment/webhook verification, idempotent fulfillment, and order records. Never expose supplier or payment credentials to the frontend.

## Production architecture

```text
Web storefront → Backend API → Payment provider
                         ↘ Authorized game/provider API
                         ↘ Database and order history
```

The supplier catalog is authoritative. Product eligibility, customer pricing, payment verification, fulfillment, and order status must be resolved server-side.

## Local development

Install dependencies and start the development server with:

```bash
pnpm install
pnpm dev
```

Run the type check before merging changes:

```bash
pnpm check
```

## Product direction

The implemented visual direction is documented in [`ideas.md`](ideas.md). It uses the **Signal Core** system: graphite operating surfaces, Plasma Cerulean accents, Neo-Swiss hierarchy, and a purchase flow built around trust, clarity, and speed. The broader implementation roadmap is available in [`docs/roadmap.md`](docs/roadmap.md).
