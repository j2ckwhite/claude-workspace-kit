// Test for session-guard.js: which notes fire on which prompts.
// Run: node .claude/hooks/session-guard.test.js   (exit 0 = pass)
const { spawnSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const HOOK = path.join(__dirname, "session-guard.js");
const cases = [
  // [prompt, visual note expected, decision note expected]
  ["build me a dashboard for my leads", true, false],
  ["I want something visual that shows the pipeline", true, false],
  ["make a landing page for the new offer", true, true],
  ["should I charge 2k or 3k a month", false, true],
  ["I was thinking we add an upsell after checkout", false, true],
  ["what's the best way to get my first 5 clients", false, true],
  ["fix the typo in this python file", false, false],
  ["rename the notes folder", false, false],
  ["what did the client say on the last call", false, false],
];

function run(prompt, sid, env) {
  const r = spawnSync("node", [HOOK], { input: JSON.stringify({ session_id: sid, prompt }), encoding: "utf8", env: { ...process.env, ...env } });
  try { fs.unlinkSync(path.join(os.tmpdir(), `claude-session-guard-${sid}.json`)); } catch {}
  return r.stdout || "";
}

let failed = 0;
cases.forEach(([prompt, wantVisual, wantDecision], i) => {
  const out = run(prompt, `test-${process.pid}-${i}`, {});
  const gotVisual = out.includes("Visual note");
  const gotDecision = out.includes("Decision note");
  const ok = gotVisual === wantVisual && gotDecision === wantDecision && !out.includes("Session note");
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  visual=${gotVisual} decision=${gotDecision}  "${prompt}"`);
});
const forced = run("fix the typo", `test-f-${process.pid}`, { SESSION_GUARD_FORCE: "1" }).includes("Session note");
if (!forced) failed++;
console.log(`${forced ? "pass" : "FAIL"}  long-chat note fires when forced`);
console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
