<p align="center">
  <img src="https://raw.githubusercontent.com/Holistic-Dogma/rainfall-devkit/main/docs/assets/rainfall-logo.png" alt="Rainfall" width="360" />
</p>

<h1 align="center">Rainfall DevKit</h1>

<p align="center"><strong>A friendly TypeScript SDK and CLI for bringing Rainfall's AI tools into the things you build.</strong></p>

<p align="center">
  <a href="https://www.npmjs.com/package/@rainfall-devkit/sdk"><img src="https://badge.fury.io/js/@rainfall-devkit%2Fsdk.svg" alt="npm version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT License" /></a>
</p>

Whether you are trying one useful tool or wiring together a bigger workflow, you are welcome here. Rainfall gives your app one API for web research, documents, data work, integrations, AI, and secure edge execution.

## The tool catalog, straight from the CLI

One API key, **243 tools** in **24 categories**. Nothing in this section is a mock-up: the commands below were run against `https://rainfall.pragma-digital.org/v1` with `@rainfall-devkit/sdk` v0.2.22, and every line of catalog output is copied verbatim from that run (snapshot: 2026-11-13). The `rainfall help` transcript further down is the one exception — it was re-rendered from the same 0.2.22 build on 2026-11-17, after the CLI's own examples were corrected to name served tool IDs.

```bash
$ rainfall version
@rainfall-devkit/sdk v0.2.22
```

```bash
$ rainfall tools list
Available tools (243 total):

vision:
  blur-detect                    Analyzes an image for blur using Laplacian varianc...

web:
  exa-web-search                 Searches the web for information using Exa.
  web-fetch                      Downloads raw HTML from a webpage and saves to clo...
  web-search                     Performs AI-powered web search with browser automa...

financial:
  finviz-quotes                  Fetches real-time stock quotes and comprehensive f...
  sec-xbrl-extractor             Extract financial data from SEC inline XBRL filing...
  simple-sec-fetch               Fetch SEC filing data by ticker or direct URL. Get...

tools:
  geocoding-service              Converts addresses into latitude/longitude coordin...
  user-input                     Collects structured input from users with customiz...

communication:
  github                         GitHub integration using Octokit SDK for repositor...
```

That is the head of the real output; the full listing is 293 lines. The CLI groups tools by their `category` field and truncates each description to 50 characters — `rainfall tools describe <tool-id>` prints the whole schema.

### Every category, and what is in it

Counts are tallied from the same `rainfall tools list` run; the third column shows the first tool IDs of each category.

| Category | Tools | Example tool IDs |
| --- | ---: | --- |
| `vision` | 1 | `blur-detect` |
| `web` | 3 | `exa-web-search`, `web-fetch`, `web-search` |
| `financial` | 3 | `finviz-quotes`, `sec-xbrl-extractor`, `simple-sec-fetch` |
| `tools` | 2 | `geocoding-service`, `user-input` |
| `communication` | 1 | `github` |
| `internal` | 2 | `hitl-with-schema`, `simple-approval-hitl` |
| `utility` | 17 | `jina-clip-embedding`, `jina-document-classifier`, `jina-document-embedding`, … |
| `finance` | 1 | `monte-carlo-simulation` |
| `research` | 1 | `perplexity` |
| `miscellaneous` | 10 | `generate-digest-from-base64`, `generate-digest-from-buffer`, `generate-digest-from-string`, … |
| `control-flow` | 3 | `execute-workflow`, `schedule`, `workflow-trigger` |
| `content` | 2 | `html-to-markdown-converter`, `text-chunker` |
| `design` | 5 | `mermaid-diagram-generator`, `figma-auth-oauth`, `figma-files-getFile`, … |
| `data` | 1 | `pivot` |
| `text` | 2 | `regex-match`, `regex-replace` |
| `tool` | 1 | `scheduling-conflict-resolution` |
| `database` | 22 | `article-create`, `article-fetch`, `article-recent`, … |
| `code` | 5 | `create-saved-script`, `delete-saved-script`, `execute-saved-script`, … |
| `cloud-storage` | 3 | `file-download`, `cloud-storage-fetch`, `temp-file` |
| `ai` | 17 | `fim`, `image-generation`, `image-generation-direct`, … |
| `svc` | 94 | `schedule-notification`, `send-notification`, `figma-files-getFileNodes`, … |
| `edge` | 9 | `claim-job`, `edge-node-heartbeat`, `get-job-status`, … |
| `dev` | 35 | `github-issues-list`, `github-issues-create`, `github-issues-get`, … |
| `oauth` | 3 | `google-oauth-authorize`, `google-oauth-token`, `google-oauth-refresh` |

### Querying the catalog

**From the CLI.** Search by keyword, then ask for the full schema of whatever you found:

```bash
$ rainfall tools search exa
Found 14 tool(s) matching 'exa':

  exa-web-search                 Searches the web for information using Exa.
  finviz-quotes                  Fetches real-time stock quotes and comprehensive f...
  jina-document-embedding        Converts text documents into numerical vectors (em...
  jina-image-embedding           Converts images into numerical vectors for visual ...
  jina-document-reranker         Reorders documents by relevance to a search query ...
  monte-carlo-simulation         Runs probabilistic simulations to model uncertaint...
  web-fetch                      Downloads raw HTML from a webpage and saves to clo...
  web-search                     Performs AI-powered web search with browser automa...
  mermaid-diagram-generator      Generates professional diagrams and flowcharts fro...
  article-create                 Creates a public news article or blog post with st...
  article-create-from-url        Automatically fetches webpage content, extracts th...
  inference-agent                Executes an AI agent with custom system prompt and...
  multisearch-agent              Search the web for multiple queries in parallel us...
  zoom                           Image zoom/crop/upscale for detail inspection. Div...
```

```bash
$ rainfall tools describe exa-web-search

  Exa Web Search
  ────────────────────────────────────────

  Description:
    Searches the web for information using Exa.

  Category: web

  Parameters:
    • query: string - Natural language search query. Be specific: "latest AI breakthroughs December 2024" works better than "AI news". Include timeframes, sources, or specific aspects you want covered.

  Output:
    • results: array
      items:
        • title: string - Search result title
        • url: string - Source URL of search result
        • content: string - Formatted, markdown content of search result (generated by an AI agent)

```

**From the SDK.** The same catalog, typed:

```ts
import { Rainfall } from '@rainfall-devkit/sdk';

const rainfall = new Rainfall({ apiKey: process.env.RAINFALL_API_KEY! });

// Every tool the account can see, with its category.
const tools = await rainfall.listTools();
console.log(tools.length, 'tools');

// The schema of one tool — parameters, output shape, category.
const schema = await rainfall.getToolSchema('exa-web-search');
console.log(schema.category, Object.keys(schema.parameters ?? {}));

// Run any tool by its catalog ID, even without a namespace wrapper.
const quotes = await rainfall.executeTool('finviz-quotes', { tickers: ['AAPL', 'GOOGL'] });
```

**Over plain HTTP.** Two endpoints, both `GET`, both authenticated with the `x-api-key` header:

```bash
# Your subscriber ID (do not print it in shared logs):
curl -s -H "x-api-key: $RAINFALL_API_KEY" \
  https://rainfall.pragma-digital.org/v1/olympic/subscribers/me

# The tool catalog behind `rainfall tools list`:
curl -s -H "x-api-key: $RAINFALL_API_KEY" \
  "https://rainfall.pragma-digital.org/v1/olympic/subscribers/<subscriber-id>/nodes/_utils/node-descriptions"

# The registry table, filtered by namespace prefix:
curl -s -H "x-api-key: $RAINFALL_API_KEY" \
  "https://rainfall.pragma-digital.org/v1/olympic/registry/tools?namespace_prefix=tools"
```

### Namespaces and categories, precisely

Three different shapes of "where a tool lives" meet in this SDK, and they are worth telling apart:

1. **Catalog tool IDs** — flat and hyphenated: `exa-web-search`, `github-issues-create`, `stripe-customers-create`. The CLI, `rainfall.executeTool()` and `rainfall run` all speak these IDs. Each one carries a `category` (the 24 categories in the table above) and a schema.
2. **SDK namespaces** — the typed DSL on the `Rainfall` class: `rainfall.web`, `rainfall.ai`, `rainfall.data`, `rainfall.integrations`, `rainfall.memory`, `rainfall.articles`, `rainfall.utils`, `rainfall.charts`. Each namespace method is a thin wrapper that calls one tool ID for you (`rainfall.web.search.exa()` calls `exa-web-search`). One exception: `rainfall.charts.finviz` calls the `/olympic/features/finviz/<TICKER>` REST endpoint directly rather than a catalog tool.
3. **Registry namespaces** — the registry table stores tools under `tools.<source>.<tool-id>`, where `<source>` is one of `rainfall`, `mcp`, `local`, or `external`. The `namespace_prefix` query parameter filters on that prefix. `src/services/tool-registry.ts` merges the three sources — registry first, then Rainfall's own catalog, then MCP servers — and resolves duplicates by source priority (local → mcp → external → rainfall).

**What the registry endpoint returned on 2026-11-13.** The registry table was empty for every prefix tried that day — no prefix, `tools`, `tools.rainfall`, `tools.svc`:

```json
{"success":true,"tools":[],"pagination":{"page":1,"per_page":50,"total":0}}
```

So the 243-tool catalog shown above comes from the subscriber node catalog (`node-descriptions`), which is what `rainfall tools list` reads. The registry endpoint answers correctly and served nothing on that date; treat the node catalog as the source of truth for what is callable today.

**Available is not the same as coded.** The SDK's typed wrappers hard-code tool IDs, and a handful of those IDs are not served. Cross-checking all 88 IDs referenced by `src/namespaces/*.ts` against the union of two served-ID sources — the **176** tool IDs published in the credential-free public catalog at `https://rainfall-devkit.com/tools/`, and the **84** IDs registered by the backend's service enhancements — **78 are served and 10 are not** (measured 2026-11-17; the credentialed 243-tool catalog behind `rainfall tools list` is a superset of the public 176).

The ten:

| Unserved SDK ID | Nearest served ID | Evidence for the neighbour |
| --- | --- | --- |
| `slack-core-postMessage` | `slack-postMessage` | live backend registration |
| `slack-core-listMessages` | `slack-listMessages` | live backend registration |
| `slack-core-addReaction` | `slack-addReaction` | live backend registration |
| `slack-core-listChannels` | `slack-conversations-list` | comment-only backend evidence |
| `slack-core-listUsers` | `slack-listUsers` | comment-only backend evidence |
| `figma-comments-getFileComments` | `figma-files-getFileComments` | live backend registration |
| `figma-comments-postComment` | `figma-files-postComment` | live backend registration |
| `notion-blocks-appendChildren` | `notion-blocks-children` | one served ID for two operations |
| `notion-blocks-retrieveChildren` | `notion-blocks-children` | one served ID for two operations |
| `digest-generator` | `generate-digest-from-base64` / `-buffer` / `-string` | one SDK ID for three served IDs |

Two things that table does **not** say. Notion is served: **14** `notion-*` IDs are published in the public catalog, and 5 of the SDK's own 7 Notion wrappers call one of them — only `notion-blocks-appendChildren` and `notion-blocks-retrieveChildren` miss, because the backend registers a single `notion-blocks-children` for both operations and there is no one-to-one rename to make. And the digest family is served: the catalog publishes `generate-digest-from-base64`, `generate-digest-from-buffer` and `generate-digest-from-string`; it is the SDK's own `digest-generator` wrapper that names an ID nobody publishes, and mapping one call onto three IDs is a product decision rather than a rename.

If a wrapper call comes back "tool not found", the catalog wins: look the tool up with `rainfall tools search <name>`, then call it by its catalog ID with `rainfall run <catalog-id>` (CLI) or `rainfall.executeTool('<catalog-id>', …)` (SDK).

## Start here — about five minutes

**1. Install the package.**

```bash
npm install @rainfall-devkit/sdk
```

**2. Add your Rainfall API key.** Get one from [Rainfall Studio](https://rainfall-studio.pragma-digital.com), then set it in your shell:

```bash
export RAINFALL_API_KEY="your-api-key"
```

**3. Make your first call.** Create `rainfall.ts`:

```ts
import { Rainfall } from '@rainfall-devkit/sdk';

const rainfall = new Rainfall({ apiKey: process.env.RAINFALL_API_KEY! });
const result = await rainfall.web.search.exa({ query: 'latest AI chip market news' });

console.log(result);
```

Run it with your preferred TypeScript runner. That is it — from here, the same client exposes the rest of the platform.

## Prefer the command line?

The `rainfall` command arrives with the package. Sign in once, browse the available tools, then run one.

```bash
rainfall auth login "$RAINFALL_API_KEY"
rainfall tools list
rainfall run exa-web-search -p '{"query":"something cool"}'
```

![The Rainfall CLI help screen](https://raw.githubusercontent.com/Holistic-Dogma/rainfall-devkit/main/docs/assets/rainfall-cli-help.png)

Use `rainfall help` whenever you need a nudge. It lists commands for authentication, tool discovery, workflows, the daemon, and edge nodes. Here is that same help screen as text, so it can be copied and searched — rendered from the 0.2.22 build on 2026-11-17:

```text
Rainfall CLI - 200+ tools, one key

Usage:
  rainfall <command> [options]

Commands:
  auth login                    Store API key
  auth logout                   Remove stored API key
  auth status                   Check authentication status
  auth google                   Authenticate with Google (Drive, Sheets, Docs)
  auth google --gmail           Authenticate with Google (includes Gmail access)
  auth google-logout            Remove Google authentication
  
  tools list                    List all available tools
  tools describe <tool>         Show tool schema and description
  tools search <query>          Search for tools
  
  run <tool> [options]          Execute a tool

  agent list                    List all available agents
  agent switch <name>           Set active agent
  agent show <name>             Show agent details
  agent chat [message]           Chat with active agent (REPL mode if no message)

  daemon start                  Start the Rainfall daemon
  daemon stop                   Stop the Rainfall daemon
  daemon restart                Restart the Rainfall daemon
  daemon status                 Check daemon status
  
  workflow new                  Create a new workflow (interactive)
  workflow run <workflow>       Run a saved workflow
  
  me                            Show account info and usage
  
  config get [key]              Get configuration value
  config set <key> <value>      Set configuration value
  config llm                    Show LLM configuration
  
  edge generate-keys            Generate key pair for edge node encryption
  edge register <proc-node-id>  Register a proc node for edge execution
  edge expose-function          Expose a local function as an edge node tool
  edge status                   Show edge node security status
  
  task add <name>               Add a new structured task
  task list                     List all tasks
  task rm <id-or-name>          Remove a task
  
  todos init                    Initialize todo list access (mints token)
  todos init --show-token       Initialize and display token for sharing
  todos token                   Show existing todo token
  todos list                    Show your todo list (default)
  todos add <title>             Add a new todo item
  todos check <id>              Mark todo as completed
  todos uncheck <id>            Mark todo as not completed
  todos rm <id>                 Remove a todo item

  version                       Show version information
  upgrade                       Upgrade to the latest version
  
  help                          Show this help message

Configuration keys:
  llm.provider                  LLM provider (rainfall|openai|anthropic|ollama|local)
  llm.baseUrl                   Base URL for the LLM API
  llm.apiKey                    API key for the LLM provider
  llm.model                     Default model to use

Options for 'run':
  --params, -p <json>           Tool parameters as JSON
  --file, -f <path>             Read parameters from file
  --raw                         Output raw JSON
  --table                       Output as table (if applicable)
  --terminal                    Output for terminal consumption (minimal formatting)
  --<key> <value>               Pass individual parameters (e.g., --query "AI news")
                                Arrays: --tickers AAPL,GOOGL (comma-separated)
                                Numbers: --count 42
                                Booleans: --enabled true

Options for 'daemon start':
  --port <port>                 WebSocket port (default: 8765)
  --openai-port <port>          OpenAI API port (default: 8787)
  --mcp-proxy                   Enable MCP proxy hub (default: enabled)
  --no-mcp-proxy                Disable MCP proxy hub
  --secure                      Enable edge node security (JWT, ACLs, encryption)
  --debug                       Enable verbose debug logging

Examples:
  rainfall auth login
  rainfall agent list
  rainfall agent switch calliope
  rainfall agent show regina
  rainfall tools list
  rainfall tools describe github-issues-create
  rainfall run exa-web-search -p '{"query": "AI news"}'
  rainfall run exa-web-search --query "AI news"
  rainfall run finviz-quotes --tickers AAPL,GOOGL,MSFT
  rainfall run github-issues-create --owner facebook --repo react --title "Bug"
  rainfall run article-summarize -f ./article.json
  rainfall daemon start
  echo '{"query": "hello"}' | rainfall run exa-web-search
```

Every example above names an ID the catalog actually serves — the `github-issues-create` in there is the live GitHub issue-creation tool, not the `github-create-issue` spelling the SDK used to print.

## What can I build?

- **Research and knowledge** — web search (`exa-web-search`, `web-search`, `perplexity`), articles and news (`article-search`, `article-recent`, `article-summarize`), semantic memory and knowledge graphs (`memory-create`, `memory-recall`, `memory-kg-walk`), embeddings and reranking (`jina-document-embedding`, `jina-document-reranker`).
- **Connected workflows** — GitHub (36 tools: issues, pull requests, repos, Actions workflows, deployments), Google Workspace (15: Drive, Docs, Sheets and OAuth), Stripe (36), Figma (15), Linear (7), Slack (5), plus RxNorm/RxNav drug data (22).
- **AI and data tasks** — OCR and vision (`ocr-text-extraction`, `pdf-text-extraction`, `llama-scout-vision`), chat completions (`xai-chat-completions`, `zai-chat-completions`), image generation, CSV and DuckDB work (`query-csv`, `duck-db-similarity-search`), document conversion (`document-format-converter`), and text utilities (`regex-match`, `json-extract`).
- **Production operations** — typed errors and retries, MCP support, secure edge nodes (the 9-tool `edge` category: registration, heartbeats, job queues), a daemon, and distributed job execution.

Some tools use your own provider credentials so you can keep control of cost and privacy — the `xai-*` and `zai-*` tools talk to the provider you configured. The SDK is designed to make that layering straightforward, and `rainfall config llm` prints the current LLM configuration.

## Where things live in this repo

| Path | What is in it |
| --- | --- |
| `src/index.ts` | Public exports: `Rainfall`, `RainfallClient`, error types, daemon and edge helpers |
| `src/sdk.ts` | The `Rainfall` class and its namespace getters |
| `src/namespaces/` | One file per namespace — `web`, `ai`, `data`, `articles`, `memory`, `integrations`, `utils`, `charts` |
| `src/client.ts` | HTTP layer: retries with backoff, rate-limit headers, schema validation, tool execution |
| `src/cli/index.ts` | CLI entry point — every `rainfall` subcommand |
| `src/cli/handlers/` | Per-tool output formatters and preflight hooks (tables, charts, image handling) |
| `src/services/tool-registry.ts` | Merges registry, Rainfall and MCP tool sources into one lookup |
| `src/services/networked.ts` | Edge node registration, heartbeats and the distributed job queue |
| `src/daemon/index.ts` | The local daemon: WebSocket server plus an OpenAI-compatible proxy |
| `src/security/edge-node.ts` | Edge node key pairs, JWTs, ACLs and encrypted payloads |
| `src/mcp.ts` | MCP server entry point |
| `docs/agents/atlas/devkit-architecture.md` | Architecture atlas — request flow, handler registry, registry schema, edge execution |
| `examples/` | `hello-world.ts`, `finviz-chart.ts`, `pdf-watcher.ts`, `tax-md-processor.ts` |

## Need a hand?

Visit [Rainfall Studio](https://rainfall-studio.pragma-digital.com) to explore the platform and run tools in the browser. If something is confusing or missing, email [fall@pragma-digital.com](mailto:fall@pragma-digital.com). We want your first workflow to feel pleasantly uneventful.

## Configuration

The SDK defaults to `https://rainfall.pragma-digital.org/v1`. Override it only when you need to target a compatible deployment:

```ts
const rainfall = new Rainfall({
  apiKey: process.env.RAINFALL_API_KEY!,
  baseUrl: 'https://rainfall.pragma-digital.org/v1',
});
```
