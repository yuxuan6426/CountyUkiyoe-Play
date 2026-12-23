[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="CountyUkiyoe · Card desk · 0206   /   0190">
</picture>

# A county card for you and your AI

You want to try selling ten servings at the Saturday market. Your assistant turns the costs into a checklist. Follow one exchange to see how it yields two different character cards.

[Play in Chinese](https://yuxuan6426.github.io/CountyUkiyoe-Play/) · [Take the English tour](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/?lang=en) · [Inspect the samples](examples/market.json)

## Take one exchange and look at both sides

Pick a scope before copying the prompt. The default asks for observations from this conversation only. A broader choice requires fresh consent. Your AI provider controls its own access and retention. Paste the response into the card desk to see the match and its limits. A share link contains the subject and ID. The report stays out of the link and the PNG.

With Node.js 22 or newer, try all three fictional receipts without sending anything to a model.

```sh
node tools/card.mjs demo human
node tools/card.mjs demo ai
node tools/card.mjs demo short
```

The player’s small trial leads to [0206](https://yuxuan6426.github.io/CountyUkiyoe-Play/#card=v1.human.0206). The assistant’s checklist leads to [0190](https://yuxuan6426.github.io/CountyUkiyoe-Play/#card=v1.ai.0190). A statement of availability alone produces no card. The game makes no claims about identity or personality.

The live app includes 427 portraits. The prompt lists 100 offline candidates. The local examples use the eight original cards, and `node tools/card.mjs verify` checks the full catalog after a build. See [deployment](DEPLOY.md), [AGPL-3.0-only](LICENSE) and [portrait terms](ASSET-LICENSE.md). Credit 县城浮世绘人物图鉴 · yuxuan6426. Keep the portraits unchanged and noncommercial.

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/CountyUkiyoe-Play. Read AGENTS.md, preserve local changes and run `node tools/reuse.mjs show batch` at the root. Use the fictional market fixture only. Identify the player’s action, V3 role ID and public URL. State the limits of the observation. Cite the command and source lines. Identify anything unverified. Use only the supplied fictional examples. Do not read private conversations, memory or tasks, call a model or send anything.

Local lookup requires Node.js 22+ and works offline.

```sh
node tools/reuse.mjs list
node tools/reuse.mjs show batch
node tools/card.mjs demo human
```

The player tries ten servings. Card 0206 has the public fragment #card=v1.human.0206. [Inspect source](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L8)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Why does a ten-serving trial suggest the noodle vendor?

Parse the player’s receipt locally to get its four-digit card ID. [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L8)

### Why does the assistant get a different card?

In the same scene the player sets up a trial and the assistant organizes the work. [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L24)

### What if the only reply is “Saturday works”?

A reply without observable choices can remain unmatched. [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L39)

### How do I keep the prompt to this conversation?

Compare the two prompt variants and the consent state after a change. [`public/app.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/app.mjs#L47)

### How are the two Lu Guofu cards kept separate?

Use the primary ID and let the player resolve an ambiguous reply. [`public/core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L219)

### What travels with a shared card?

Separate the V3 explanation from the public role URL. [`public/core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L350)

The gallery supplies 427 fictional characters. The prompt carries 100 candidates for offline use. The card desk understands prose and V1–V3 receipts for one observed exchange.

This is a character game. A match cannot assess someone’s real identity or psychology. An external AI service handles any information you give it under its own settings.

CountyUkiyoe · yuxuan6426　Portraits CC BY-NC-ND 4.0　Code AGPL-3.0-only
