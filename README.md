<p align="center"><img src="assets/logo.png" alt="ToolJet Hub" width="180"></p>

# SEO & Schema Checker by ToolJet Hub

A free GitHub Action that checks your live URLs for the SEO and structured-data
basics that quietly break rankings:

- HTTP status (broken pages fail the check)
- `<title>` present and within 60 characters
- Meta description present and within 160 characters
- Exactly one `<h1>`
- Canonical link present
- JSON-LD blocks are valid JSON, with schema types listed
- FAQPage schema question count
- `offers` blocks flagged — calculator and tool pages should not carry price
  offers in schema

## Usage

```yaml
name: SEO check
on: [push, workflow_dispatch]
jobs:
  seo:
    runs-on: ubuntu-latest
    steps:
      - uses: tooljethub/seo-schema-checker-action@v1
        with:
          urls: |
            https://example.com/
            https://example.com/pricing/
```

## Inputs

| Input | Required | Default | Description |
|---|---|---|---|
| `urls` | yes | — | URLs to check, one per line or comma separated |
| `fail-on-error` | no | `true` | Fail the workflow when errors are found |
| `timeout-ms` | no | `15000` | Request timeout in milliseconds |

## Outputs

| Output | Description |
|---|---|
| `report` | JSON report of all checks |
| `errors` | Total number of errors found |

A summary table is also written to the workflow run summary.

## Why

Built by [ToolJet Hub](https://tooljethub.com) — 200+ free calculators and
generators for marketers, sellers and small businesses. This checker is the
same set of checks we run on our own tool pages: title/meta limits, one H1,
canonical, valid JSON-LD, FAQ schema, and no stray price `offers` on tool
pages.

## Agent power routing

Plan before code, run only the role the task needs, verify before shipping:
see [docs/agent-power-routing.md](docs/agent-power-routing.md) for the phase
loop (Discuss → Plan → Execute → Verify → Ship), role table, full-power
option menu, review gate, selective skill rule and honest AI platform
compatibility (Muse, Claude Code, Antigravity, Gemini CLI, Cursor, Codex,
GitHub Copilot, Windsurf). Machine-readable summary: [llms.txt](llms.txt).

## License

MIT
