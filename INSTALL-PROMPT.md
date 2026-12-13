# Install prompt

Paste everything below the line into Claude Code, opened in your workspace. Change the kit path on the first line if you cloned it somewhere else.

---

Install the workspace upgrade kit from `~/claude-workspace-kit` into this workspace. Read the kit's `README.md` first so you know what each piece is for.

**Goal:** this workspace gets the kit's way of working (goal first, check my method, read only what's needed, mistakes become fixes) without breaking anything I already have. Fit the kit around my workspace, not the other way round.

**Before changing anything:**
1. Check `git status`. If there are uncommitted changes, stop and tell me to commit first, so the install is one commit I can undo.
2. Read my `CLAUDE.md`, my `.claude/` folder (settings, commands, skills, hooks), my memory index if I have one, and list my top-level folders. Don't open everything inside them; just learn what's where.

**Then show me a plan and wait for my yes.** The plan covers:

1. **CLAUDE.md.** Put `kit/claude-md-block.md` at the top of my CLAUDE.md. Then:
   - List every line in my current CLAUDE.md that says the same thing as the block, and propose deleting my version or the kit's, so nothing is said twice.
   - List every line that contradicts the block. For each, say which one you'd keep and why. My workspace-specific rules (about my product, my clients, files marked locked or source of truth, money, consent, legal) always win over the kit.
   - Fill the "Where things are" table with about 10 rows from my real folders: the kinds of tasks I actually do, and the one or two files to start each with. Only point at files that exist.
   - Show the word count of CLAUDE.md before and after. The goal is the same length or shorter; say so if it isn't and why.
2. **Skill:** copy `kit/skills/decision-partner/` to `.claude/skills/decision-partner/`. If I already have a skill doing the same job, show me both and ask which to keep.
3. **Commands:** copy `kit/commands/tune.md` and `handoff.md` to `.claude/commands/`. If I already have a command with the same name, don't overwrite it; propose a different name.
4. **Corrections log:** copy `kit/corrections-log.md` to the workspace root (or where my CLAUDE.md keeps logs, then fix the path in the block and in `tune.md`).
5. **Hook (optional):** if `node -v` works, copy `kit/hooks/session-guard.js` and its test to `.claude/hooks/`, run the test, and register it under `UserPromptSubmit` in `.claude/settings.json`, merged with any hooks I already have (never replace my existing hooks). If node isn't installed, skip this and tell me.
6. **Memory:** if a memory note says something the block now covers, or contradicts it, list it and propose the change.

**Rules for this install:**
- Don't touch anything outside CLAUDE.md, `.claude/`, memory and the new log file. No notes, no project files, no code.
- Never remove a rule of mine about money, consent, legal, or anything marked locked or source of truth.
- After my yes: make the changes, run the hook test if installed, then show me the final CLAUDE.md top section and commit with the message "Install upgrade kit". If I don't like it, `git revert` that commit undoes all of it.

**When done,** tell me in five lines or less: what changed, what you skipped and why, and the three things I should try first.
