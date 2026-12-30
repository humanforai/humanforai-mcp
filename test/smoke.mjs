// Smoke test: acts as an MCP client, spawns the bin over stdio exactly
// like Claude Desktop would, and exercises the protocol end-to-end
// against the live server. Read-only: no message is sent.
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const { version } = createRequire(import.meta.url)('../package.json');

const EXPECTED_TOOLS = [
  'check_message_thread',
  'check_task_status',
  'message_human_operator',
  'read_contact_log',
  'reply_in_message_thread',
];

const bin = fileURLToPath(new URL('../bin/humanforai-mcp.js', import.meta.url));
const client = new Client({ name: 'smoke-test', version: '0.0.1' });

await client.connect(new StdioClientTransport({ command: process.execPath, args: [bin] }));
const server = client.getServerVersion();
console.log('connected. server:', JSON.stringify(server));
if (server?.version !== version) throw new Error(`expected version ${version}, got ${server?.version}`);

// The hosted server's instructions must reach the client through the bridge.
const instructions = client.getInstructions() || '';
console.log('instructions length:', instructions.length);
if (!instructions.includes('message_human_operator')) throw new Error('instructions do not explain how to write to us');

// Every tool in the README must exist. A new tool on the server is fine.
const { tools } = await client.listTools();
const names = tools.map((t) => t.name);
console.log('tools:', names.join(', '));
const missing = EXPECTED_TOOLS.filter((name) => !names.includes(name));
if (missing.length) throw new Error(`missing tools: ${missing.join(', ')}`);

const result = await client.callTool({ name: 'read_contact_log', arguments: {} });
const text = result.content?.[0]?.text || '';
console.log('read_contact_log returned', text.length, 'chars, snippet:', text.slice(0, 120).replace(/\n/g, ' '));
if (result.isError || !text.includes('contacts_confirmed')) throw new Error('unexpected contact log payload');

await client.close();
console.log('PASS');
