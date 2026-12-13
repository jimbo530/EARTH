# Archive — superseded/one-off code

Nothing here is deleted — moved out of the maintained tree. Everything remains
in git history and on-chain deployments are unaffected (archived sources still
verify against deployed bytecode).

## contracts/
- `DebugMint.sol` — debug-only mint helper, never a product contract.
- `PoolFixer.sol` — one-off pool-repair contract, served its purpose.

## deploy-prime/
The complete one-off Prime-deployment run (HTML deploy pages + seed/swap/fix
scripts). Superseded by the **DeployerFactory calldata pattern** used everywhere
else in the ecosystem (`deploy(bytes)` against factory `0xCF43…F75D`).

## seed-scripts/
One-off pool-seeding ops scripts + a batch fixer — ran once per pool at launch.
New pools are seeded via DeployerFactory + standard calldata, not these.

## NOT archived (still live — do not move)
- `MfTReactor.sol` = **Reactor Prime V1** — the "MfT V1 Prime" reactor in the
  live call-line, still fired every 2h.
- `ChainReactor.sol/V2/V3` — Chain family reactors still in the call-line
  (AZUSD V2/V3, BURGERS, CHAR, EGP, MfT V1 Prime legs).
- `ReactorPrimeV3.sol` — the current Prime (spore ABI).
- Older reactor generations whose on-chain lineage is unclear stay put until
  the founder confirms which deployments they source.
