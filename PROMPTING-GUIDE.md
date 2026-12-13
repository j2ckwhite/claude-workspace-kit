# How to ask so you get what you meant

Claude can't read your mind. When it gets something wrong, it's usually doing its best guess with what you gave it. Most bad outputs come from three gaps: it didn't know the goal, it didn't know the format, or it didn't know what "good" looks like. Fix those and most of the problem goes away.

## 1. Lead with the goal, not the task

The steps you have in mind are a guess at how to get there. Give it the goal and let it check your steps.

> **Weak:** "Write me 5 follow-up texts."
> **Better:** "I want more of my quiet leads to book. Most go cold after I send the price. I was thinking 5 follow-up texts, but tell me if there's a better move."

The second one lets it say "the problem is the price text, not the follow-ups" if that's true.

## 2. Say the format out loud

If you don't say what you want to *look at*, it picks what it thinks is best, and that's often a text doc. Name the thing.

> **Weak:** "Build me something visual for my pipeline."
> **Better:** "Build an interactive HTML page for my pipeline: one card per lead with name, stage and days since last reply, a filter for stage at the top, dark background, works on my phone. Not a document."

Words that help: *interactive page, dashboard, clickable mockup, diagram, slide, spreadsheet, one-pager, table*. Say who it's for and where they'll see it (phone, laptop, printed).

## 3. Show it what good looks like

A screenshot or link beats any description. "Make it look like this" plus a screenshot gets you 80% of the way on the first try. For writing, paste one example you like and say what you like about it.

## 4. Give it all the variables

Anything you'd weigh in your head, it needs on the page: who it's for, what they already think, budget, deadline, what you've already tried, what's off the table. Voice dictation is great for this. Ramble; it's built to find the point.

## 5. Let it play the goal back

With the kit installed, it repeats back your goal, the format and its assumptions before building anything big. Read that one message properly. If it got the format wrong, this is where you catch it, in five seconds instead of after a full build. Say "yes" or fix the one line that's off.

## 6. Set defaults once, not every chat

If you keep typing the same thing ("make it mobile friendly", "keep it short", "no corporate words"), it belongs in your instructions. Tell it: "add that to my CLAUDE.md as a default."

## 7. Turn repeat mistakes into fixes

When you're fixing the same kind of thing over and over in a chat, stop and say:

> "Look at all the fixes I've made in this chat. Log the ones that will come up again in corrections-log.md."

Then every couple of weeks run `/tune`. It finds the line in your instructions causing the mistake and fixes that, instead of piling on more rules. Your instructions will never be perfect on day one. They get better every week you do this.

## 8. Push back with reasons, ask for depth

If you disagree, say why ("that won't work because my buyers are older"). It changes its mind on new facts, not on repetition. Say "go deeper" when a quick answer isn't enough.

## 9. One big job per chat

Long chats get worse: the start gets summarized and your early details get lost. When a chat has been going a while, run `/handoff` and start fresh with what it gives you.

---

**A prompt shape that works for almost anything:**

> **Goal:** what I want to happen, with a number if there is one.
> **Context:** who it's for, what I've tried, what's off the table.
> **Output:** the format, what it should look like, where it'll be used. (Attach a screenshot if you have one.)
> **My idea:** how I was thinking of doing it. Tell me if there's a better way.
