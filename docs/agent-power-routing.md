# Agent Power Routing — Plan First, Right Role, Verified Ship

How to get the most out of this repository (checking live URLs in CI for title, meta, canonical, H1 and JSON-LD schema basics) without wasting tokens,
context or review time. The system below combines four ideas in our own words:
plan-before-code discipline, a Discuss → Plan → Execute → Verify → Ship phase
loop with written state, automated pull-request review, and selective skill
discovery. It works with any AI coding assistant that can read Markdown rules
or skills; see the compatibility table at the end.

Maintained by [ToolJet Hub](https://tooljethub.com) — free calculators,
generators and SEO tools for marketers, sellers and small businesses.

## The phase loop (every task, scaled to its size)

1. **Discuss** — restate the goal, constraints and definition of done. Ask only
   questions that change the outcome.
2. **Plan** — write the plan before code or content: files to touch, steps,
   risks, and how each step will be verified. No plan, no build.
3. **Execute** — do the smallest next step. Keep a short `STATE` note (what is
   done, what is next, what is blocked) and a `CONTEXT` note (decisions and
   facts) so a fresh session can resume without re-reading everything. This
   written state is the anti-context-rot rule: decisions live in files, not
   only in chat history.
4. **Verify** — run the tests or checks, read the result back, and compare it
   with the plan. A claim without evidence is not done.
5. **Ship** — commit with a clear message, update the changelog or docs the
   change affects, and record what remains open.

Small tasks compress the loop (one-line plan, quick check); large tasks expand
it. The loop itself is never skipped.

## Role routing — only the needed role runs

| Role | Runs when | Output |
|---|---|---|
| Planner | Any non-trivial task, before building | Written plan with steps and verification |
| Researcher | Facts, keywords, APIs or competitor data are needed | Sourced notes, no invented numbers |
| Builder | The plan is approved | The change itself, smallest safe step first |
| Tester | After every build step | Test/check results, pass or exact failure |
| Reviewer | Before ship, and on every pull request | Findings by severity; blockers fixed first |
| Writer | Docs, README, FAQ or article text changes | Clear English, honest claims, working links |

Routing rule: start with the Planner, then call only the roles the task
actually needs. Running every role on every task wastes context and produces
noise; running none produces unverified work.

## Full-power option menu

Pick the level that matches the task — full power is available, not mandatory:

- **Quick fix** — Discuss + Execute + Verify. For typos and one-line changes.
- **Standard build** — full phase loop, Planner + Builder + Tester.
- **Deep audit** — Researcher + Reviewer first, findings ranked, then fix in
  small verified batches.
- **Content / SEO pass** — Writer + Researcher: keyword and intent check,
  structure, FAQ answers, internal links, schema where it truly applies.
- **Release** — Tester + Reviewer + Writer: tests green, review gate passed,
  changelog and docs updated before tagging.

## Review gate

- Every pull request gets an automated first review (see `.coderabbit.yaml` —
  calm, English, non-blocking profile) plus human judgement on blockers.
- Blockers: wrong numbers, broken links, secrets in files, failing tests,
  claims that cannot be verified. Warnings are fixed or explicitly accepted.
- Never merge on a red test or an unread review.

## Selective skill discovery

Skill catalogues are libraries, not shopping lists. Search for the one skill
that matches the current task, read it, and apply only that. Never bulk-install
skills: each extra skill costs context, can conflict with project rules, and
must be trusted before it runs. Prefer skills already in this repository.

## AI platform compatibility (honest)

This repository is Markdown skills, rules and docs. Platforms below can use
that material, but the exact file format differs — adapt, do not assume an
identical native install:

| Platform | How this repo is used |
|---|---|
| Muse | Markdown skills and rules read directly in chat |
| Claude Code | Skills plus `CLAUDE.md` project instructions |
| Antigravity | Markdown rules and workflows |
| Gemini CLI | Context files such as `GEMINI.md` pointing at these docs |
| Cursor | Rules adapted into Cursor rule files |
| Codex | `AGENTS.md` instructions referencing these docs |
| GitHub Copilot | Custom instructions adapted from these rules |
| Windsurf | Markdown rules adapted into Windsurf rule files |

## FAQ

### How do I use this repository with an AI coding assistant?
Point the assistant at the README first, then at this routing guide. Ask it to
plan before building, run only the roles the task needs, and verify with tests
or live checks before claiming done.

### Does this work with Muse, Claude Code, Cursor and Codex?
Yes — the content is Markdown skills and rules. Muse and Claude Code read
skills most directly; Cursor, Codex, Windsurf, Gemini CLI, Antigravity and
GitHub Copilot use their own rule or instruction files, so adapt the format as
shown in the compatibility table.

### Why plan before code?
A short written plan catches wrong assumptions before they become code or
content, makes verification explicit, and lets any session resume from the
state note instead of starting over.

### Should I install every skill I find?
No. Selective discovery only: find the one skill the task needs, review it,
then use it. Bulk installs waste context and add unreviewed instructions.

### Where can I try the free tools behind this project?
At [ToolJet Hub](https://tooljethub.com) — free calculators and generators for
marketing, e-commerce, finance and everyday use, no sign-up needed.
