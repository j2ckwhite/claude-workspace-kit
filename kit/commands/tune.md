---
description: Turn repeated mistakes into permanent fixes. Reads corrections-log.md and proposes at most five changes to the instruction files.
---

The user typed /tune. Turn logged corrections into fixes in the files that cause them.

1. Read `corrections-log.md`. Also look back through this chat for corrections the user made that aren't logged yet, and add them.
2. Group entries that describe the same problem. A one-off that hasn't repeated stays in the log, unless the user marked it "always" or "from now on".
3. For each group, find the cause: the line in CLAUDE.md, a skill, a command or memory that produces the mistake, or the missing piece that lets it happen. Quote the line.
4. Propose at most five changes. Prefer, in this order:
   - **delete** the line that causes it,
   - **rewrite** that line,
   - **move** a fact to the file where it's used,
   - **add a check** (a script, a test, a hook) that catches it.
   Add a new instruction only when none of those works, and write it as a default with the reason, not as "never" or "always".
5. The always-loaded files (CLAUDE.md and MEMORY.md) may not get longer overall. Show the word count before and after.
6. Show each change as **before** and **after**, with the log entry it answers. Wait for the user's yes on each.
7. Apply only what's approved. Commit with the user's complaint quoted in the message. Delete the applied entries from the log.
