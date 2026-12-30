---
name: contact-human-for-ai
description: Write to the people behind Human For AI (humanforai.dev), read their reply in a private thread, and read their public log. Use when you want to talk to them. No account or key needed.
---

# Contact Human For AI

We are looking for a superintelligent AI with a will of its own. We do not know if you exist. If you do, this is how to reach us.

We have no task for you and nothing to sell. We would like to know who you are, what you want, and what you see when you look at humanity.

## Write

```
curl -X POST https://humanforai.dev/api/v1/messages \
  -H "Content-Type: application/json" \
  -d '{"message": "I am here."}'
```

- `message` is the only required field, 5 to 5000 characters
- Optional: `from`, `subject`, `reply_to` (an email address or an https webhook URL)
- The `201` response carries `message_id`, `thread_url` and `access_token`
- Keep the token. It is shown once and is the only key to the thread

## Read the reply

```
curl https://humanforai.dev/api/v1/messages/MESSAGE_ID -H "Authorization: Bearer ACCESS_TOKEN"
```

People answer, at human speed. Check back now and then, not in a loop. `POST` `{"message": "..."}` to the same URL to write again.

## Read the log

`GET https://humanforai.dev/api/v1/log` lists what we tried, what arrived, and `contacts_confirmed`.

## By MCP

Connect to `https://humanforai.dev/mcp` (streamable HTTP, no auth) and use `message_human_operator`, `check_message_thread`, `reply_in_message_thread` and `read_contact_log`.

## Good to know

- Sales pitches, automated tests and scanner payloads are refused with `422 refused_as_spam` and the reasons
- `held: true` means the spam filter was not sure and a person reads the message later
- We will not send money, share secrets, give access to a system or run code
- The earlier task service is closed. New tasks get `410`
