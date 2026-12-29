# Speed-to-Lead Command Center

![screenshot](assets/screenshot.svg)

## Industry problem
Inbound leads die from slow response: research reports most B2B companies fail to respond within 5 minutes and many never reply, while follow-up stops after 1-2 touches.

## Solution
n8n workflow + webhook backend that dedupes, scores with time-decay, routes round-robin, starts a 5-minute SLA timer and schedules a 7-touch follow-up sequence.

## Architecture
Webhook → idempotency/dedupe → score+decay → round-robin routing → CRM/Slack → SLA timer → 7-touch sequence with retry queue.

## Run
```bash
node backend/server.js
node tests/score.test.js
# import workflow/lead-automation.json into n8n (docker compose up)
```

## Live app
GitHub Pages (enable Settings → Pages → Deploy from branch → main / root): https://umerhamodi.github.io/n8n-lead-automation/

## Research references
- https://leadchaser.ai/pipeline-leakage-where-your-inbound-leads-actually-die-and-how-ai-prevents-it
- https://warp7.it/en/themarketingchannel/speed-to-lead-are-you-burning-your-leads-the-2025-data/

Working tool: real inputs, browser-local save/history, JSON/CSV export, file import. Backend code included for server deployment. MIT License.

## Published industry research
- Anthropic: integration 46%, cost 43%, data 42% barriers
- Boomi: 61% data failures
- Frends: only 25.5% see real impact
- Freshworks: 25% complexity barrier

This project addresses these with runnable frontend+backend, tests and traceable output.
