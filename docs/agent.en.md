# CountyUkiyoe-Play · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/?lang=en) · [JSON](../agent.json)

The gallery supplies 427 fictional characters. The prompt carries 100 candidates for offline use. The card desk understands prose and V1–V3 receipts for one observed exchange.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Node.js 22+

```sh
node tools/reuse.mjs list
node tools/reuse.mjs search batch
node tools/reuse.mjs show batch
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## batch · Why does a ten-serving trial suggest the noodle vendor?

Use the fictional market fixture only. Identify the player’s action, V3 role ID and public URL. State the limits of the observation.

```sh
node tools/reuse.mjs show batch
```

Parse the player’s receipt locally to get its four-digit card ID. [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L8)

The player tries ten servings. Card 0206 has the public fragment #card=v1.human.0206.

Verify at the root

```sh
node tools/card.mjs demo human
```


## partner · Why does the assistant get a different card?

Read the synthetic assistant receipt. Separate organizing the list from choosing the batch size. Verify the mode, ID and old link.

```sh
node tools/reuse.mjs show partner
```

In the same scene the player sets up a trial and the assistant organizes the work. [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L24)

The assistant’s three-column list maps to 0190, the briefcase. The URL ends in #card=v1.ai.0190.

Verify at the root

```sh
node tools/card.mjs demo ai
```


## pause · What if the only reply is “Saturday works”?

Read the short fixture. Check status, role_id, patterns and limits without inventing player actions.

```sh
node tools/reuse.mjs show pause
```

A reply without observable choices can remain unmatched. [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L39)

The status is insufficient_evidence, role_id is null and patterns is empty. The checker returns no link.

Verify at the root

```sh
node tools/card.mjs demo short
```


## scope · How do I keep the prompt to this conversation?

Use synthetic data to compare the default, scope change, prompt limits and receipt fields. Distinguish a request to a model from its actual access.

```sh
node tools/reuse.mjs show scope
```

Compare the two prompt variants and the consent state after a change. [`public/app.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/app.mjs#L47)

The default is current. Changing scope requires fresh consent. The extended prompt allows up to 20 already authorized records.

Verify at the root

```sh
node --test tests/identity.test.mjs
```


## names · How are the two Lu Guofu cards kept separate?

Test namesakes, full-width digits, conflicting labels and a trailing explanation. Check whether trait words can replace the primary ID.

```sh
node tools/reuse.mjs show names
```

Use the primary ID and let the player resolve an ambiguous reply. [`public/core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L219)

IDs 0005 and 2978 distinguish the entries. A shared name alone or a conflicting ID requires review.

Verify at the root

```sh
node --test tests/identity.test.mjs
```


## share · What travels with a shared card?

Use fixtures to compare the original report, invitation and link. Check earlier versions and describe an independent QR check for the PNG.

```sh
node tools/reuse.mjs show share
```

Separate the V3 explanation from the public role URL. [`public/core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L350)

The fragment uses #card=v1.mode.id. The explanation, observations and limits stay out of that link.

Verify at the root

```sh
node --test tests/core.test.mjs
```

## Scope and maintenance

Use only the supplied fictional examples. Do not read private conversations, memory or tasks, call a model or send anything. This is a character game. A match cannot assess someone’s real identity or psychology. An external AI service handles any information you give it under its own settings.

See DEPLOY.md. Check both builds, legacy receipts, QR destinations and portrait hashes. The independent gh-pages root serves the whole public site.

CountyUkiyoe · yuxuan6426　Portraits CC BY-NC-ND 4.0　Code AGPL-3.0-only
