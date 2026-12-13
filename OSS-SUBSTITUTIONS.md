# OSS substitutions — bespoke code → maintained OSS

Status of every "reinvented wheel" identified in `COMPOSITION.md`.
Rule: prefer maintained OSS for infra problems; keep product code (contracts,
game logic, forensic tooling) bespoke.

| Bespoke file(s) | Replaced by | Status |
|---|---|---|
| `tools/reactor-call-line.js` (575 LOC) | `tools/gelato-reactor-heartbeat/` — Gelato Web3 Function (~30 LOC handler + config) | ✅ w3f written; founder deploys + funds 1Balance. Old script kept as forensic fallback |
| `tools/keeper.js` | same Gelato task infra (separate w3f or same task, different cadence) | ⏳ port when heartbeat proves out |
| `deploy-prime/*` (~1.4K LOC) | **DeployerFactory `deploy(bytes)` calldata** — the ecosystem's own standard | ✅ archived to `archive/deploy-prime/` |
| `tools/seed-*.js` (2.9K LOC) | DeployerFactory + standard calldata | ✅ archived to `archive/seed-scripts/` |
| `tools/build-{prime,deploy}-pages.js` | static deploy docs (DeployerFactory pattern needs no page-builder) | ⏳ archive once the last deploy page is unused |
| `tools/deploy-prime.js` | DeployerFactory | ⏳ archive with the above |

## Ecosystem-wide (mft-bnkr-sync)
| Bespoke | OSS | Status |
|---|---|---|
| Charity-fund endowment logic | **Octant v2 YDS** (ERC-4626 yield-donating, MIT) — same pattern CEN implements | new flavors → YDS |
| Fee splitter (staging) | **0xSplits** | flag if undeployed |
| Tramo/vesting locks | **Sablier / Hedgey** | per `verify/IMPACT-RAILS-RESEARCH.md` |
| Impact claims | **EAS** (MIT) + hypercerts schemas | per claims audit |
| Ad-hoc verify `.cjs` scripts | `cast` + sourcify — thin glue only | gradual |
