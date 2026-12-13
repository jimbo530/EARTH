# Composition — EARTH

Reactor network tools + contracts

Categories: `product-contract` (deployed/immutable — source kept for verification),
`product-logic` (first-party app/game code — no OSS equivalent), `reinvented-wheel`
(bespoke code duplicating maintained OSS — refactor target), `test`, `artifact`, `docs`.

| Category | LOC |
|---|---:|
| product-contract | 4,645 |
| product-logic | 4,617 |
| reinvented-wheel | 8,529 |
| test | 90 |
| artifact | 9,214 |
| docs | 1,147 |
| other | 29 |

**Bespoke code: 17,881 LOC · reinvented-wheel share: 8,529 LOC**

## Reinvented wheels (refactor targets)

| File | LOC | OSS replacement |
|---|---:|---|
| `EARTH/archive/seed-scripts/fix-splash-batch.py` | 591 | one-off ops script → archive after use |
| `EARTH/tools/reactor-call-line.js` | 575 | keeper loop → Gelato Web3 Function / Chainlink Automation |
| `EARTH/tools/build-prime-pages.js` | 435 | page-builder → static site generator or keep as build tool |
| `EARTH/archive/seed-scripts/seed-char-pool.js` | 367 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/tools/build-deploy-pages.js` | 364 | bespoke deploy → Foundry script / DeployerFactory calldata |
| `EARTH/archive/seed-scripts/seed-btc-pool.js` | 357 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/archive/seed-scripts/seed-mft-pool.js` | 340 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/archive/seed-scripts/seed-poop-pool.js` | 336 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/archive/seed-scripts/seed-azusd-pool.js` | 324 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/archive/seed-scripts/seed-tgn-pool.js` | 318 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/archive/seed-scripts/seed-burgers-pool.js` | 286 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/archive/seed-scripts/seed-azusd-v3-reactor.js` | 278 | bespoke deploy/seed → Foundry script / DeployerFactory |
| `EARTH/tools/deploy-bomi-reactor.js` | 269 | bespoke deploy → Foundry script / DeployerFactory calldata |
| `EARTH/tools/keeper.js` | 239 | keeper loop → Gelato Web3 Function |
| `EARTH/archive/seed-scripts/seed-usdc-pool.js` | 229 | bespoke deploy/seed → Foundry script / DeployerFactory |
