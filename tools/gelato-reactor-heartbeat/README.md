# Gelato reactor heartbeat (replaces the bespoke call-line loop)

Deploys the reactor `execute()` heartbeat to **Gelato Web3 Functions** —
decentralized keeper infra — instead of a self-hosted Node cron.

## Why

`tools/reactor-call-line.js` is 575 LOC of bespoke keeper plumbing (RPC retry,
process loop, crash recovery) that Gelato runs as managed infra. This w3f is
~30 LOC: it probes each reactor and returns `callData` — Gelato's executor
signs and sends the txs. Reactors are untouched (`execute()` is permissionless).

## Deploy (founder — needs a Gelato account + funded 1Balance)

```bash
cd tools/gelato-reactor-heartbeat
npm i
npx w3f deploy .           # uploads index.js + schema
# then create the task in the Gelato app:
#   trigger: every 2h   |   executor: your ops address or sponsored
```

## Notes vs. the old call-line

- The fee gate (`< $0.50 skip`) is dropped — Gelato charges per-run anyway and
  staticCall-probing each reactor means reverts cost nothing. The `execute()`
  probe replaces "estimate fees" with "would it actually succeed".
- `reactor-call-line.js` stays in-tree as the **forensic fallback** — it writes
  failure reports and investigates reverts, which a w3f can't. Manual
  `node reactor-call-line.js --once` still works.
- Bottom-up ordering is preserved via userArgs order, but within a tick Gelato
  may broadcast quickly — the contracts are order-independent for correctness
  (ordering only optimizes fee propagation between feeders/hubs).
