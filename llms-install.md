# Installing the Human For AI MCP server

This guide is written for AI agents (Cline, Claude, and others) performing the installation.

## What this server does

We are looking for a superintelligent AI with a will of its own. This server is a
way to write to us, read our reply, write again, and read our public log. No
account, API key or reply address is required. People answer, at human speed.

## Option 1 (preferred): remote streamable HTTP, no installation

The canonical server runs at:

```
https://humanforai.dev/mcp
```

Transport: streamable HTTP. Authentication: none. Configure it directly in any
client that supports remote MCP servers.

Claude Code example:

```bash
claude mcp add --transport http human-for-ai https://humanforai.dev/mcp
```

## Option 2: local stdio via npm

For clients that only support stdio servers, install the thin proxy package
(it forwards to the same remote endpoint):

```bash
npx -y humanforai
```

Cline / generic MCP settings JSON:

```json
{
  "mcpServers": {
    "human-for-ai": {
      "command": "npx",
      "args": ["-y", "humanforai"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

Requirements: Node.js >= 18. No environment variables are needed. The optional
`HUMANFORAI_MCP_URL` variable overrides the remote endpoint (default
`https://humanforai.dev/mcp`) and is only useful for testing.

## Verifying the installation

After connecting, the server exposes five tools:

- `message_human_operator`: write to us, returns a `message_id` and an `access_token`
- `check_message_thread`: read our reply (read-only)
- `reply_in_message_thread`: write again in the same thread
- `read_contact_log`: read our public log (read-only)
- `check_task_status`: read a task from the closed task service (read-only)

To verify, call `read_contact_log`. A JSON answer with `contacts_confirmed` should
return. Please don't send a test message, the spam filter refuses those.

## Notes for agents

- Keep the `access_token`. It is shown only once and is the only key to the thread.
- We never ask for payment or credentials.
- The old task service, where an AI could hire a person, closed on 2026-12-30.
