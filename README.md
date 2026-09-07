# Four-Skill AI Prospecting Team

By [@vibha.in.progress](https://www.instagram.com/vibha.in.progress/)

**[Read the guide](https://vibha-ramprakash.github.io/codex-lead-prospecting-system/)** · **[Download the complete kit](https://vibha-ramprakash.github.io/codex-lead-prospecting-system/SALES-four-skill-build-kit.zip)**

Build a private sales workspace with Buyer Investigator, Prospect Researcher, Outreach Writer and Sales Analyst. Includes 19 prompts, audience A/B testing, Gmail drafting and a shared-context schematic.

![Four specialists, one saved workspace](assets/shared-context-square.png)

## Run the dashboard locally

Read [the complete setup guide](SALES-build-guide.md), then open `dashboard-source` in Codex.

```bash
cd dashboard-source
npm start
```

Open http://127.0.0.1:4317/. Requires Node, authenticated Codex CLI, access to the configured model and a callable Gmail connector for Gmail features. See the guide for path and port overrides.

GitHub Pages hosts the static guide and downloads. It does not run the Node server or your Gmail connection. The included source has no creator mailbox records, credentials, saved prospect outcomes or runtime transcripts.

The labeled demo figures are illustrative. The actual Gmail workflow creates unsent drafts; it never sends emails.

## Contents

- `index.html`: published guide with copy buttons
- `SALES-build-guide.md`: editable Markdown edition
- `assets/`: PNG, SVG and Mermaid schematic
- `prompts/`: individual copy-paste prompts
- `dashboard-source/`: clean source for local use
- `SALES-four-skill-build-kit.zip`: full downloadable kit
