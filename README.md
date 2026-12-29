# n8n Lead Automation

Importable n8n workflow that receives a lead webhook, validates and scores it, routes hot leads instantly, and stores an audit record.

![Project screenshot](assets/screenshot.svg)

## Architecture
Webhook → Validate → Score → Route (hot/warm) → Notify → Audit log. Scoring logic is also extracted to `src/score.js` so it is unit-testable outside n8n.

## Run
```bash
docker compose up -d  # then import workflow/lead-automation.json in n8n
```

## Test
```bash
node --test tests/*.test.js
```

## What this demonstrates
- Production-style structure, validation and error handling
- Automated tests with no paid service required for the demo
- Clear configuration through environment variables where applicable
- Honest scope: demo data is labelled and no fake customers or metrics are claimed

Built by Muhammad Umer Mubarik.
