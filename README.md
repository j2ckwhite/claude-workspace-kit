# Claude workspace upgrade kit

This is the setup that fixed the "I asked for one thing and got something else" problem in my own workspace. It does four things:

1. **Claude works out your goal first.** On anything bigger than a quick fix, it plays back what it thinks you want, what you'll get (including the format, so "visual" doesn't come back as a wall of text), and the defaults it's assuming. You say "yes" or correct it, then it builds. One extra message per task, way fewer redos.
2. **It tells you when your way isn't the best way.** You give it the goal, it checks whether the method you asked for actually gets there, and says so if it doesn't.
3. **It reads only what the task needs.** A short "where things are" table in your CLAUDE.md points it at the right files, so it stops wandering through everything or missing the one file that matters.
4. **Mistakes turn into permanent fixes.** When you correct it, it logs the correction. Every couple of weeks you run `/tune` and it turns the repeat mistakes into fixes in your instructions, without bloating them.

Read `PROMPTING-GUIDE.md` first. It's one page and it's the part that makes the biggest difference.

## What's in here

| File | What it is |
|---|---|
| `PROMPTING-GUIDE.md` | How to ask for things so you get what you meant. With examples. |
| `INSTALL-PROMPT.md` | The one prompt you paste into Claude Code. It installs everything into your workspace and fits it around what you already have. |
| `kit/claude-md-block.md` | The "How to work with me" section that goes into your CLAUDE.md. |
| `kit/skills/decision-partner/` | A skill for business decisions (offer, price, niche, where time or money goes). It pushes back instead of agreeing. |
| `kit/commands/tune.md` | `/tune`: turns logged mistakes into fixes, at most five at a time. |
| `kit/commands/handoff.md` | `/handoff`: writes a start prompt for a fresh chat when this one gets long. |
| `kit/hooks/session-guard.js` | Optional. A small script that adds a one-line reminder when a chat gets too long, when you ask for something visual, or when you're making a decision. |
| `kit/corrections-log.md` | Where corrections get logged until you run `/tune`. |
| `app/instructions-for-claude.txt` | A short version for the Claude app (claude.ai, desktop, phone), where artifacts come from. |

## Install (about 10 minutes)

**In Claude Code:**

1. Commit your workspace as it is right now, so anything can be undone (`git add -A && git commit -m "before upgrade kit"`).
2. Clone this repo next to your workspace (not inside it):
   `git clone <this repo's URL> ~/claude-workspace-kit`
3. Open Claude Code in your workspace and paste the whole prompt from `INSTALL-PROMPT.md`.
4. It will show you what it plans to change and wait for your yes. Read the changes to your CLAUDE.md before you say yes.

**In the Claude app** (only if you also use claude.ai or the desktop/phone app for building stuff):

1. Settings, then **Instructions for Claude** (or "personal preferences").
2. Paste `app/instructions-for-claude.txt` and fill in the last two lines.

## Day to day

- **Small stuff** (a fix, a lookup, a rename): it just does it.
- **Anything you'll judge** (a page, a tool, a plan, a message to a client): it plays back goal, format and assumptions first. Reply "yes", or fix the one thing it got wrong. If you've already said exactly what you want, it skips the playback. Say "just do it" to skip it any time.
- **A business decision:** it says how deep it's going (quick, standard, deep), checks your idea against other ways to get there, and gives a straight verdict.
- **It gets something wrong that'll happen again:** tell it, and say "log that." It adds it to `corrections-log.md`.
- **Every two weeks or so:** run `/tune`. Approve the fixes you agree with.
- **A chat has been going for hours, or it says it was summarized:** run `/handoff` and start a new chat with what it gives you. Long chats get dumber, every time.

## Why it's built this way

- **The goal check lives in CLAUDE.md, not in a skill.** Skills only load when something triggers them, and "build me a page" doesn't trigger anything. CLAUDE.md is read every time.
- **Fewer rules, written as defaults with a reason.** A pile of "never" and "always" lines makes the model stiff and defensive. `/tune` is not allowed to make your always-loaded files longer overall, and it prefers deleting or rewriting the line that causes a mistake over adding a new one.
- **Corrections wait for `/tune` instead of being patched mid-task.** Patching instructions in the middle of a job is how contradictions pile up. Logging them and fixing them in one sitting keeps the instructions clean.
- **It holds its view unless you give it something new.** Models drift toward whatever you said last. That's a trait of the model, not your files, so the instructions tell it what counts as a reason to change its mind.

## Undo

Everything the install touches is in git. `git log` shows the install commit; `git revert <that commit>` undoes it.
