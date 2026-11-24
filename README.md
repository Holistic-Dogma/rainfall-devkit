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

The catalog is a list of tools you can call. It is not a picture. `rainfall tools list` reads the subscriber node catalog and prints every tool the signed-in account can see, grouped by category. The commands below were run on 2026-11-23 from this package at v0.2.22, against `https://rainfall.pragma-digital.org/v1`. Output is copied from those runs. Nothing here is illustrated.

```text
$ rainfall version
@rainfall-devkit/sdk v0.2.22
```

```text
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

That is the head of a 293-line listing. The count on the first line is the source of the numbers in the table below: **243 tools, 24 categories**, from that one run.

### Every category, and what is in it

Tallied from the same `rainfall tools list` output. The third column is the first tool id the CLI printed in that category, not a sample invented later.

| Category | Tools | First tool id |
| --- | ---: | --- |
| `vision` | 1 | `blur-detect` |
| `web` | 3 | `exa-web-search` |
| `financial` | 3 | `finviz-quotes` |
| `tools` | 2 | `geocoding-service` |
| `communication` | 1 | `github` |
| `internal` | 2 | `hitl-with-schema` |
| `utility` | 17 | `jina-clip-embedding` |
| `finance` | 1 | `monte-carlo-simulation` |
| `research` | 1 | `perplexity` |
| `miscellaneous` | 10 | `generate-digest-from-base64` |
| `control-flow` | 3 | `execute-workflow` |
| `content` | 2 | `html-to-markdown-converter` |
| `design` | 5 | `mermaid-diagram-generator` |
| `data` | 1 | `pivot` |
| `text` | 2 | `regex-match` |
| `tool` | 1 | `scheduling-conflict-resolution` |
| `database` | 22 | `article-create` |
| `code` | 5 | `create-saved-script` |
| `cloud-storage` | 3 | `file-download` |
| `ai` | 17 | `fim` |
| `svc` | 94 | `schedule-notification` |
| `edge` | 9 | `claim-job` |
| `dev` | 35 | `github-issues-list` |
| `oauth` | 3 | `google-oauth-authorize` |

`svc` is the large integration bucket (Stripe, Slack, Figma, Linear, and the rest of the service tools this account can see). `dev` is the GitHub family (`github-issues-*`, `github-repos-*`, `github-pulls-*`, `github-workflows-*`, `github-deployments-*`). Categories are labels the node catalog attaches to a tool. They are not namespaces.

### Querying the catalog

Three ways, same catalog.

**CLI.** Search is a substring over id and description. Describe prints the schema the API returned for one id.

```text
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

```text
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

**SDK.** The same two reads, plus a call, on the client you already constructed:

```ts
const tools = await rainfall.listTools();
const schema = await rainfall.getToolSchema('exa-web-search');
const result = await rainfall.executeTool('exa-web-search', { query: 'latest AI chip market news' });
```

`listTools()` is what `rainfall tools list` calls. It hits the subscriber node catalog (`/olympic/subscribers/<id>/nodes/_utils/node-descriptions`) and returns `{ id, name, description, category }` rows. `getToolSchema(id)` is what `tools describe` calls. `executeTool(id, params)` runs one tool. The namespace helpers (`rainfall.web.search.exa`, and the rest) are thin wrappers over `executeTool` — they do not have a second catalog.

**HTTP.** No SDK required. The node catalog needs your key. The registry endpoint does not, and today it does not return tools either — see below.

```bash
# subscriber node catalog — the list the CLI prints. Needs Authorization.
curl -sS -H "Authorization: Bearer $RAINFALL_API_KEY" \
  "$RAINFALL_BASE/olympic/subscribers/$SUBSCRIBER_ID/nodes/_utils/node-descriptions"

# one tool's schema
curl -sS -H "Authorization: Bearer $RAINFALL_API_KEY" \
  "$RAINFALL_BASE/olympic/subscribers/$SUBSCRIBER_ID/nodes/_utils/node-schema/exa-web-search"

# registry table — answers without a key, and currently answers empty
curl -sS "$RAINFALL_BASE/olympic/registry/tools?namespace_prefix=tools"
```

`RAINFALL_BASE` defaults to `https://rainfall.pragma-digital.org/v1`.

### Namespaces and categories, precisely

A tool has three addresses. They are not interchangeable.

1. **Catalog id + category.** The id is a flat string (`exa-web-search`, `github-issues-list`, `stripe-customers-create`). The category is the group `tools list` prints (`web`, `dev`, `svc`). This is the address `executeTool` and `rainfall run` take.

2. **SDK namespace.** Eight wrappers live on the client: `web`, `ai`, `data`, `integrations`, `memory`, `articles`, `utils`, `charts`. Each method calls `executeTool` with a hard-coded id, except `rainfall.charts.finviz`, which fetches `olympic/features/finviz/<ticker>` directly and renders locally. The wrappers are convenience, not a second registry.

3. **Registry namespace.** `getRegistryTools(prefix)` calls `GET /olympic/registry/tools?namespace_prefix=<prefix>`. The SDK's own example shape is `tools.<source>.<tool-id>`, and `ToolSourceType` in `src/types.ts` is `'rainfall' | 'mcp' | 'local' | 'external'`. `ToolRegistry.refresh()` loads registry rows first, then rainfall node-catalog rows, then MCP rows, and keeps the first id it saw. That merge only matters once the registry table has rows.

### What the registry endpoint returns right now

Unauthenticated, 2026-11-23, four prefixes, all HTTP 200:

```text
{"success":true,"tools":[],"pagination":{"page":1,"per_page":50,"total":0}}
```

Same body for `tools`, `tools.rainfall`, `tools.svc`, and `tools.mcp`. The registry table answers correctly and serves nothing yet. The 243 tools above come from the node catalog, not from this endpoint. `getRegistryTools()` today returns that empty body. Use `listTools()` or `rainfall tools list` if you want the catalog.

### Two catalogs, and which one carried which number

Do not treat one list as the other.

| Source | Measured 2026-11-23 | What it is |
| --- | ---: | --- |
| `rainfall tools list` (this package, signed in) | **243 tools, 24 categories** | The subscriber node catalog. Every CLI block above was copied from this run. |
| `https://rainfall-devkit.com/tools/` (no key) | **213 ids** (176 lowercase + 37 camelCase) | The public page. Credential-free. Not the CLI listing. |
| `GET /olympic/registry/tools` | **0 tools** | The registry table. Empty for every prefix tried. |

The two catalogs overlap on 184 ids. 59 ids were in the CLI listing and not on the public page (the `github-*` family and the RxNav family, among others). 29 ids were on the public page and not in this account's CLI listing — all 21 `notion-*` ids, plus 8 `supabase-*` ids. That split is why a count copied from one source into a sentence about the other becomes a false sentence. The numbers above name their source.

### A wrapper call and a catalog id are not the same claim

`src/namespaces/*.ts` on this tree hard-codes **88** tool ids. Cross-checked against the two catalogs above:

- **70** of those 88 ids appear in the 243-tool CLI listing.
- **5** more appear on the public page and not in this account's CLI listing: `notion-pages-create`, `notion-pages-retrieve`, `notion-pages-update`, `notion-databases-query`, `notion-databases-retrieve`. The public page publishes 21 `notion-*` ids. This account's node catalog returned zero. Absence from one subscriber's `tools list` is not absence from the platform.
- **13** appear in neither catalog. Nine are the old GitHub spellings the CLI listing no longer uses — `github-create-issue`, `github-list-issues`, `github-get-issue`, `github-update-issue`, `github-add-issue-comment`, `github-get-repository`, `github-list-branches`, `github-list-pull-requests`, `github-get-pull-request`. The listing serves `github-issues-*`, `github-repos-*`, and `github-pulls-*` instead. Two are hyphenated Notion block ids (`notion-blocks-append-children`, `notion-blocks-retrieve-children`); the public page publishes `notion-blocks-appendChildren` and `notion-blocks-retrieveChildren`. One is `perplexity-search`; the listing serves `perplexity`. One is `digest-generator`; the listing serves `generate-digest-from-base64`, `generate-digest-from-buffer`, and `generate-digest-from-string`.

A wrapper that names an id neither catalog publishes will fail with "tool not found" when you call it. Prefer the id `rainfall tools list` or the public page actually prints. The built-in `rainfall help` text still names `github-create-issue` in two examples; that text is quoted below unchanged, and it is one of the 13.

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

`rainfall.web.search` is an object with `.exa` and `.perplexity`, not a function. The call above is the shape `src/types.ts` types. Run it with your preferred TypeScript runner. That is it — from here, the same client exposes the rest of the platform.

## Prefer the command line?

The `rainfall` command arrives with the package. Sign in once, browse the available tools, then run one.

```bash
rainfall auth login "$RAINFALL_API_KEY"
rainfall tools list
rainfall run exa-web-search -p '{"query":"something cool"}'
```

![The Rainfall CLI help screen](https://raw.githubusercontent.com/Holistic-Dogma/rainfall-devkit/main/docs/assets/rainfall-cli-help.png)

The same help, as text, from `rainfall help` on 2026-11-23 (this package, v0.2.22). Two examples in it name `github-create-issue`. That id is one of the 13 the catalogs do not publish — see the drift paragraph above. The help text is quoted as the CLI printed it.

```text
$ rainfall help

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
  rainfall tools describe github-create-issue
  rainfall run exa-web-search -p '{"query": "AI news"}'
  rainfall run exa-web-search --query "AI news"
  rainfall run finviz-quotes --tickers AAPL,GOOGL,MSFT
  rainfall run github-create-issue --owner facebook --repo react --title "Bug"
  rainfall run article-summarize -f ./article.json
  rainfall daemon start
  echo '{"query": "hello"}' | rainfall run exa-web-search

```

Use `rainfall help` whenever you need a nudge. It lists commands for authentication, tool discovery, workflows, the daemon, and edge nodes.

## What can I build?

Counts below are from the 2026-11-23 `rainfall tools list` run, except Notion, which that run did not return.

- **Research and knowledge** — web search (`exa-web-search`, `web-search`, `perplexity`), document intelligence, vector and keyword retrieval, and entity relations.
- **Connected workflows** — the integrations that run returned: GitHub 36 (1 `github` plus 35 `github-*` under `dev`), Google Workspace 15, Stripe 36, Figma 15, Linear 7, Slack 5, RxNav 22. Notion is not in that list. The public tool page publishes 21 `notion-*` ids; this account's node catalog returned none. Do not read a missing row as "Notion does not exist."
- **AI and data tasks** — OCR, vision, OpenAI-compatible chat, CSV/JSON handling, DuckDB, conversions, and similarity search.
- **Production operations** — typed errors and retries, MCP support, secure edge nodes, a daemon, and distributed job execution.

Some tools use your own provider credentials so you can keep control of cost and privacy. The SDK is designed to make that layering straightforward.

## Where things live in this repo

| Path | What it is |
| --- | --- |
| `src/sdk.ts` | The client. Namespaces, `listTools()`, `getToolSchema()`, `executeTool()`, `getRegistryTools()`. |
| `src/client.ts` | HTTP. Node catalog at `.../node-descriptions`. Registry at `/olympic/registry/tools`. |
| `src/namespaces/` | The eight wrappers. Each `executeTool('...')` call is a hard-coded catalog id. |
| `src/services/tool-registry.ts` | Merge order: registry, then rainfall nodes, then MCP. First id wins. |
| `src/cli/index.ts` | `rainfall tools list`, `search`, `describe`, `run`, and `help`. |
| `src/types.ts` | `ToolSourceType` and the namespace interfaces, including `web.search.exa`. |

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
