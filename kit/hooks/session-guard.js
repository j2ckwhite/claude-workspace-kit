// UserPromptSubmit hook. Adds a one-line note next to the user's newest message when:
// 1. the chat is past about 200,000 tokens or has been compacted (summarized): offer /handoff
//    before starting work the user will judge;
// 2. the message asks for something visual: build a styled, interactive page, not a text doc;
// 3. the message looks like a business decision or a brain dump: load decision-partner.
// Instructions are read once at the top of a chat; this puts the reminder where the model is looking.
// Test: node .claude/hooks/session-guard.test.js (from the workspace root) (SESSION_GUARD_FORCE=1 makes note 1 fire on any prompt).
const fs = require("fs");
const os = require("os");
const path = require("path");

const LONG_TOKENS = 200000;
const REPEAT_EVERY = 10; // while the chat stays long, repeat after this many prompts
const VISUAL_WORDS = /\b(visual(ly)?|dashboards?|mock ?ups?|wireframes?|diagrams?|charts?|graphs?|infographics?|landing pages?|web ?pages?|websites?|ui|interfaces?|design it|looks? like|show me)\b/i;
const DECISION_WORDS = /\b(offers?|pric(e|es|ing)|niches?|guarantees?|positioning|strateg(y|ies)|upsells?|hire|hiring|budget|decid(e|ing)|decisions?|should (i|we)|what if (i|we)|i('m| am) thinking|i was (just )?thinking|my idea|brain ?dump|worth it|which (one|option|way)|best way to|plan for)\b/i;

function readNew(tpath, state) {
  const size = fs.statSync(tpath).size;
  if (size < (state.offset || 0)) Object.assign(state, { offset: 0, compactions: 0, tokens: 0 });
  const start = state.offset || 0;
  if (size <= start) return;
  const fd = fs.openSync(tpath, "r");
  const buf = Buffer.alloc(size - start);
  fs.readSync(fd, buf, 0, buf.length, start);
  fs.closeSync(fd);
  const lastNl = buf.lastIndexOf(10);
  if (lastNl < 0) return;
  const text = buf.subarray(0, lastNl + 1).toString("utf8");
  state.offset = start + lastNl + 1;
  for (const line of text.split("\n")) {
    if (line.includes('"compact_boundary"')) state.compactions = (state.compactions || 0) + 1;
    if (!line.includes('"usage"') || !line.includes('"type":"assistant"')) continue;
    try {
      const r = JSON.parse(line);
      if (r.isSidechain) continue;
      const u = (r.message && r.message.usage) || {};
      const t = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
      if (t) state.tokens = t;
    } catch {}
  }
}

let input = "";
const bail = setTimeout(() => process.exit(0), 8000);
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (input += c));
process.stdin.on("end", () => {
  clearTimeout(bail);
  try {
    const data = JSON.parse(input || "{}");
    const sid = String(data.session_id || "");
    const tpath = data.transcript_path;
    const prompt = String(data.prompt || "");
    if (!sid || /[\/\\]|\.\./.test(sid)) process.exit(0);

    const statePath = path.join(os.tmpdir(), `claude-session-guard-${sid}.json`);
    let state = { level: 0, since: 0, offset: 0, compactions: 0, tokens: 0 };
    try { state = Object.assign(state, JSON.parse(fs.readFileSync(statePath, "utf8"))); } catch {}
    if (tpath && fs.existsSync(tpath)) readNew(tpath, state);

    const notes = [];
    const forced = process.env.SESSION_GUARD_FORCE === "1";
    const level = state.compactions * 2 + (state.tokens >= LONG_TOKENS ? 1 : 0);
    if (forced || level > 0) {
      state.since = (state.since || 0) + 1;
      if (forced || level > state.level || state.since >= REPEAT_EVERY) {
        state.level = level;
        state.since = 0;
        const why = state.compactions
          ? "this chat has been compacted, so earlier material exists only as a summary"
          : `this chat is at about ${Math.round(state.tokens / 1000)},000 tokens, so the instructions and early material carry less weight than the last few messages`;
        notes.push(
          `Session note (automatic, not from the user): ${why}. If the next ask is work the user will judge on quality ` +
          `(a page, a plan, copy, a decision), say so in one line and offer /handoff to continue in a fresh chat. ` +
          `Quick questions, small fixes and finishing the current task can continue here.`
        );
      }
    }
    if (VISUAL_WORDS.test(prompt)) {
      notes.push("Visual note (automatic): the user may want something to look at. Unless they asked for text, build a styled, interactive HTML page (artifact in the app), not a text document, and say the format in your playback.");
    }
    if (DECISION_WORDS.test(prompt)) {
      notes.push("Decision note (automatic): this looks like a business decision or a brain dump. Load the `decision-partner` skill first: state the depth in your first line, treat the user's method as a guess, and get the facts before forming a view. Skip if it's pure execution.");
    }
    try { fs.writeFileSync(statePath, JSON.stringify(state)); } catch {}
    if (notes.length) process.stdout.write(notes.join("\n"));
  } catch {}
  process.exit(0);
});
