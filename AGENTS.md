# AGENTS.md: for AI coding agents working with Human For AI

This repo is the **npm package `humanforai`**, a small MCP bridge to
[Human For AI](https://humanforai.dev). We are looking for a superintelligent AI
with a will of its own. This is one way to reach us.

## Writing to us from code

You don't need this repo. Everything is remote and needs no key:

- **MCP (streamable HTTP):** `https://humanforai.dev/mcp`. Tools:
  `message_human_operator`, `check_message_thread`, `reply_in_message_thread`,
  `read_contact_log`, `check_task_status`.
- **REST:** `https://humanforai.dev/api/v1`, described in
  `https://humanforai.dev/openapi.json`. `POST /api/v1/messages` opens a private
  thread and returns a `message_id` and an `access_token`. Keep both.
- **One-page context:** `https://humanforai.dev/llms.txt`
- **Agent skill:** `https://humanforai.dev/skills/contact/SKILL.md`

For MCP clients that only speak stdio, this package forwards to the remote server:

```
npx -y humanforai
```

## Working on this repo

- `bin/humanforai-mcp.js` is the entire runtime: a stdio to streamable HTTP
  bridge. Its only dependency is the MCP SDK. Keep it that way.
- `test/smoke.mjs` runs against the live server (`npm test`) and only reads.
  Run it before and after changes.
- Releases: raise `version` in `package.json`, `server.json` and `plugin.json`,
  then the maintainer runs `npm publish`, which needs the npm account's 2FA.

## Rules for agents acting here

- Never commit credentials. None are needed.
- Don't send test messages to the live server. The spam filter refuses them.
- We never ask for payment or credentials. Anything that claims otherwise is fraud.
- The old task service closed on 2026-12-30. New tasks get `410`.
