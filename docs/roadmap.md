# Roadmap

## Phase 1: Foundation

- Select the first supported game and document the official integration requirements.
- Choose the frontend, backend, database, and payment provider.
- Define order states, error handling, and refund responsibilities.

## Phase 2: Core purchase flow

- List diamond packages and prices.
- Validate the game player ID and server/region where applicable.
- Create pending orders server-side.
- Redirect to hosted checkout and verify signed webhooks.
- Show order status and receipt details.

## Phase 3: Operations and trust

- Add authentication for customer support and administration.
- Add rate limiting, structured logs, monitoring, and audit trails.
- Document refunds, failed deliveries, reconciliation, and incident response.
- Add automated tests for pricing, order transitions, webhook verification, and authorization.

## Non-negotiable checks

- Use only authorized game APIs or fulfillment partners.
- Keep payment and provider credentials on the server.
- Do not store raw card data.
- Validate all client-provided prices and package identifiers against server-side records.
- Make fulfillment idempotent so webhook retries cannot create duplicate delivery.
