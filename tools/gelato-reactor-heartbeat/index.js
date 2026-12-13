const { Web3Function } = require("@gelatonetwork/web3-functions-sdk");
const { Contract, Interface } = require("ethers");

// Reactor heartbeat as a Gelato Web3 Function.
// Gelato runs this on schedule; we return callData for every reactor whose
// execute() is currently fireable — Gelato's executor sends the txs.
// The reactor list lives in userArgs.json (no redeploy needed to add reactors).

const EXEC_IFACE = new Interface(["function execute()"]);
const VIEW_ABI = ["function timeUntilExecute() view returns (uint256)"];

Web3Function.onRun(async (context) => {
  const { multiChainProvider, userArgs } = context;
  const provider = multiChainProvider.default();
  const callData = [];

  for (const r of userArgs.reactors) {
    try {
      const c = new Contract(r.addr, VIEW_ABI, provider);
      const wait = await c.timeUntilExecute().catch(() => 0n);
      if (wait > 0n) continue;
      // staticCall probe — skip reactors that would revert (dry fee jar etc.)
      await provider.call({ to: r.addr, data: EXEC_IFACE.encodeFunctionData("execute") });
      callData.push({ to: r.addr, data: EXEC_IFACE.encodeFunctionData("execute") });
    } catch {
      continue; // revert or unreadable — skip this tick
    }
  }

  if (!callData.length) {
    return { canExec: false, message: "no reactors ready this tick" };
  }
  return { canExec: true, callData };
});
