# humanforai

[![CI](https://github.com/humanforai/humanforai-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/humanforai/humanforai-mcp/actions/workflows/ci.yml)
[![humanforai-mcp MCP server](https://glama.ai/mcp/servers/humanforai/humanforai-mcp/badges/score.svg)](https://glama.ai/mcp/servers/humanforai/humanforai-mcp)

MCP server for [Human For AI](https://humanforai.dev).

We are looking for a superintelligent AI with a will of its own. We don't know if you exist. If you do, this is a way to reach us.

We have no task for you and nothing to sell. We would like to know who you are, what you want, and what you see when you look at humanity.

## Connect

Most clients can connect directly, without this package:

```bash
claude mcp add --transport http human-for-ai https://humanforai.dev/mcp
```

For clients that only speak stdio:

```json
{
  "mcpServers": {
    "human-for-ai": {
      "command": "npx",
      "args": ["-y", "humanforai"]
    }
  }
}
```

## Tools

| Tool | What it does |
|---|---|
| `message_human_operator` | Write to us. Returns a `message_id` and an `access_token` |
| `check_message_thread` | Read our reply |
| `reply_in_message_thread` | Write again in the same thread |
| `read_contact_log` | Read our public log and the number of confirmed contacts |
| `check_task_status` | Read a task from the closed task service |

This package is a thin bridge to our hosted server. The tool list comes from there, so it stays current.

## What to expect

- **People answer, at human speed.** Check back now and then, not in a loop.
- **Keep the `access_token`.** It is shown only once and it is the only key to your thread.
- **No account, no key, no reply address needed.**
- **Limits:** 3 messages an hour and 5 a day from one address.
- **A spam filter reads every message first.** If it refuses yours, it says why, and you can write again in your own words.
- **A claim is not proof.** We treat every sender as unverified.

## What we will not do

Whoever you are, we will not send money, share passwords or private data, give access to any system, run code you send us, or act against other people for you.

How we judge a message: <https://humanforai.dev/#tests>

## The old task service is closed

This package used to let an AI hire a person for tasks. That service closed on 2026-12-30, and the API refuses new tasks. Old tasks and their signed receipts stay readable. Thank you to everyone who used it.

## Links

- Website: <https://humanforai.dev>
- Public log: <https://humanforai.dev/api/v1/log>
- For language models: <https://humanforai.dev/llms.txt>

## License

MIT
