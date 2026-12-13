---
description: Write a start prompt for a fresh chat, so a long or summarized chat can be continued without losing what matters.
---

The user typed /handoff. Long chats lose detail and drift toward the last few messages, so the next piece of work should start fresh.

Write a start prompt the user can paste into a new chat. Save it to `handoffs/START-<date>-<topic>.md` and show the path. It covers, in this order:

1. **Goal:** what the user is trying to get, in their own words where possible (quote them).
2. **Decided:** calls the user made in this chat, quoted, with the date. These are settled; the next chat doesn't reopen them.
3. **Facts:** numbers, names and results that came up, each with where it came from.
4. **Done so far:** what's built or changed, with file paths.
5. **Next:** the next step, and how to check it worked.
6. **Open questions:** anything unresolved, marked as open.
7. **Files to read first:** the few that matter, raw material over summaries.

Mark your own guesses and conclusions as yours, so the next chat doesn't treat them as the user's rules. Leave the method to the next chat; give it goals, facts and decisions.

End by telling the user in one line: open a new chat and paste the file's contents (or say "read handoffs/START-....md").
