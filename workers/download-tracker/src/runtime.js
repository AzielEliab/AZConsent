/**
 * AZConsent download-tracker read surface.
 * /v1 and /mcp do not increment DOWNLOADS. GET never enables mesh.
 * This Worker does not run check-purpose and it is not a second FragGate door.
 * Author: Aziel Eliab only. SPDX-License-Identifier: Apache-2.0
 */
import { classifyV1Path, doorTargetUrl } from "./door.js";

const PRODUCT = "azconsent";
const NAME = "AZConsent";
const VERSION = "0.1.0";
const AUTHOR = "Aziel Eliab";
const HOST = "https://azconsent-download-tracker.vibelock.workers.dev";
const GITHUB = "https://github.com/AzielEliab/AZConsent";
const CATALOG_MCP = "https://aziel-runtime.vibelock.workers.dev/mcp";
const FRAGGATE_CALL = "https://aziel-runtime.vibelock.workers.dev/v1/fraggate/call";
const MOTTO =
  "Exact-purpose, time-bounded, checked against local revocation. A positive result is advisory only: local_match_not_authority.";
const LIMITATION =
  "AZConsent 0.1.0 is a local preview. It compares an exact purpose and subject with fixture-supplied Unix seconds and a local revoked flag. A pass returns local_match_not_authority and authorizes nothing. It does not mint a Runtime receipt, prove identity, authenticate a user, or recall copies already sent. Times in the fixture are not a trusted clock. DecisionGATE remains the action gate. AZOS remains the registered-command surface. Catalog status on the starter candidate is not_registered. This Worker counts downloads and serves the source archive. It does not execute check-purpose. Hosted FragGate on aziel-runtime remains the fabric door. GET never enables mesh. The rose-star image is a visual brand mark only. Author: Aziel Eliab only. Apache-2.0. Forks are always allowed. This source file does not deploy the Worker.";

const READ_OPS = ["health", "skill", "doctor", "limitation", "describe"];
const DOOR_NOTE =
  "This Worker serves the counted source archive and read-only status. It does not run check-purpose. Local AZConsent runs with npm test and npm run preview -- fixtures/example.json. GET never enables mesh. /v1 and /mcp do not increment.";

const SKILL = `---
name: azconsent
description: >-
  Exact-purpose time-bounded grant preview against local revocation.
  A positive result is advisory only. Author Aziel Eliab.
---

# AZConsent

${MOTTO}

Author: **Aziel Eliab**. Identity is Aziel Eliab only.
Version: ${VERSION}
GitHub: ${GITHUB}
Download tracker: ${HOST}/download
Stats: ${HOST}/stats
Archive: azconsent-0.1.0.tar.gz (built from this repository; package.json ${VERSION})

${DOOR_NOTE}

Always send \`User-Agent: Mozilla/5.0\`.

## This Worker

| Method | Path | What |
|--------|------|------|
| GET | \`/download\` | Counted gzip of azconsent-0.1.0.tar.gz. HTTP 200. |
| GET | \`/go\` | Same archive. HTTP 200. |
| GET | \`/stats\` | Full counter JSON. Does not increment. |
| GET | \`/count\` | Compact counter JSON. Does not increment. |
| GET | \`/v1/health\` | Tracker liveness of this process. Does not increment. |
| GET | \`/v1/skill\` | This markdown. Does not increment. |
| GET | \`/v1/doctor\` | Read-only self-check. Does not increment. |
| GET | \`/v1/limitation\` | Preview honesty text. Does not increment. |
| GET | \`/v1/describe\` | Read-only describe. Does not increment. |
| GET | \`/v1/fraggate/list\` | PROXY to aziel-runtime. Not a second door. |
| POST | \`/v1/fraggate/call\` | PROXY to aziel-runtime. FragGate remains the executable door. |
| GET | \`/v1/mesh\` | PROXY. Does not enable mesh. |
| GET | \`/mcp\` | MCP docs. Does not increment. |
| POST | \`/mcp\` | JSON-RPC for the read-only tools below. |

Catalog MCP: \`${CATALOG_MCP}\`. AZConsent is not a registered Softwares-tab slug in this starter.
Local preview: \`npm run preview -- fixtures/example.json\`

## Preview

- \`npm test\` runs the fixture cases.
- \`check-purpose\` stays in the local process. This Worker returns AZCONSENT-DOOR for that op.
- A pass is not authorization.
`;

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders() },
  });
}

function describeBody() {
  return {
    ok: true,
    product: PRODUCT,
    name: NAME,
    version: VERSION,
    author: AUTHOR,
    identity: "Aziel Eliab only",
    license: "Apache-2.0",
    forks: "always allowed",
    github: GITHUB,
    motto: MOTTO,
    surface: "download-tracker",
    asset: "azconsent-0.1.0.tar.gz",
    advisory_only: true,
    authorizes_action: false,
    software_tab: false,
    catalog_status: "not_registered",
    local: { command: "npm run preview -- fixtures/example.json" },
    door: "fraggate",
    slug: PRODUCT,
    read_ops_here: READ_OPS,
    agent_path: FRAGGATE_CALL,
    note: DOOR_NOTE,
  };
}

function healthBody() {
  return {
    ok: true,
    product: PRODUCT,
    name: NAME,
    version: VERSION,
    author: AUTHOR,
    surface: "download-tracker",
    advisory_only: true,
    authorizes_action: false,
    software_tab: false,
    door: "fraggate",
    slug: PRODUCT,
    kv_increment: false,
    mesh_enabled_by_get: false,
    note: DOOR_NOTE,
  };
}

function doctorBody() {
  return {
    ok: true,
    product: PRODUCT,
    version: VERSION,
    author: AUTHOR,
    identity: "Aziel Eliab only",
    worker_local: true,
    fraggate_live: false,
    asset: "azconsent-0.1.0.tar.gz",
    grant_check_here: false,
    note: "Read-only self-check. The preview stays in the local Node process after install. This response does not enable mesh, does not mint a receipt, and does not authorize a grant.",
  };
}

function doorRefusal(op) {
  return {
    ok: false,
    code: "AZCONSENT-DOOR",
    op,
    door: "fraggate",
    slug: PRODUCT,
    advisory_only: true,
    authorizes_action: false,
    agent_path: FRAGGATE_CALL,
    local: "npm run preview -- fixtures/example.json",
    note: `This Worker does not run \`${op}\`. Use the local AZConsent preview. Nothing was written and nothing was enabled.`,
  };
}

function openapiSpec() {
  return {
    openapi: "3.0.3",
    info: {
      title: "AZConsent download tracker",
      version: VERSION,
      description: DOOR_NOTE,
      license: { name: "Apache-2.0", url: "https://www.apache.org/licenses/LICENSE-2.0" },
    },
    servers: [{ url: HOST }],
    paths: {
      "/download": { get: { operationId: "downloadArchive", summary: "Counted download of azconsent-0.1.0.tar.gz", responses: { "200": { description: "gzip archive" } } } },
      "/go": { get: { operationId: "goArchive", summary: "Same counted archive as /download", responses: { "200": { description: "gzip archive" } } } },
      "/stats": { get: { operationId: "stats", summary: "Full counter JSON. Does not increment.", responses: { "200": { description: "stats JSON" } } } },
      "/count": { get: { operationId: "downloadCount", summary: "Compact counter JSON. Does not increment.", responses: { "200": { description: "count JSON" } } } },
      "/v1/health": { get: { operationId: "health", summary: "Tracker process status", responses: { "200": { description: "health" } } } },
      "/v1/skill": { get: { operationId: "skill", summary: "Skill markdown", responses: { "200": { description: "markdown" } } } },
      "/v1/doctor": { get: { operationId: "doctor", summary: "Read-only self-check", responses: { "200": { description: "doctor" } } } },
      "/v1/limitation": { get: { operationId: "limitation", summary: "Preview honesty text", responses: { "200": { description: "limitation" } } } },
      "/v1/describe": { get: { operationId: "describe", summary: "Read-only describe", responses: { "200": { description: "describe" } } } },
      "/mcp": { post: { operationId: "mcp", summary: "MCP JSON-RPC for read-only AZConsent tracker tools", responses: { "200": { description: "JSON-RPC" } } } },
    },
  };
}

function mcpTools() {
  return [
    { name: "azconsent_health", description: "Tracker process status. Does not run check-purpose or enable mesh.", inputSchema: { type: "object", properties: {} } },
    { name: "azconsent_skill", description: "Skill markdown for AZConsent 0.1.0.", inputSchema: { type: "object", properties: {} } },
    { name: "azconsent_doctor", description: "Read-only self-check of this download tracker.", inputSchema: { type: "object", properties: {} } },
    { name: "azconsent_limitation", description: "Preview honesty text. A pass is not a grant.", inputSchema: { type: "object", properties: {} } },
    { name: "azconsent_describe", description: "Read-only describe of the local preview and this tracker.", inputSchema: { type: "object", properties: {} } },
  ];
}

function mcpInitialize() {
  return {
    protocolVersion: "2025-03-26",
    capabilities: { tools: { listChanged: false } },
    serverInfo: { name: "azconsent-download-tracker", version: VERSION },
    instructions: DOOR_NOTE + " Catalog MCP remains " + CATALOG_MCP + ". This tracker does not execute check-purpose.",
  };
}

function readTool(name) {
  if (name === "azconsent_health" || name === "health") return healthBody();
  if (name === "azconsent_skill" || name === "skill") return { skill: SKILL };
  if (name === "azconsent_doctor" || name === "doctor") return doctorBody();
  if (name === "azconsent_limitation" || name === "limitation") return { ok: true, limitation: LIMITATION, version: VERSION };
  if (name === "azconsent_describe" || name === "describe") return describeBody();
  return null;
}

async function handleMcp(request) {
  if (request.method === "GET" || request.method === "HEAD") {
    const docs = {
      product: PRODUCT,
      version: VERSION,
      author: AUTHOR,
      protocol: "mcp",
      door: "fraggate",
      slug: PRODUCT,
      catalog_mcp: CATALOG_MCP,
      tools: mcpTools().map((t) => t.name),
      advisory_only: true,
      note: DOOR_NOTE,
    };
    if (request.method === "HEAD") return new Response(null, { status: 200, headers: corsHeaders() });
    return json(docs);
  }
  if (request.method !== "POST") return json({ error: "method not allowed" }, 405);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }
  const id = body && Object.prototype.hasOwnProperty.call(body, "id") ? body.id : null;
  const method = body && body.method;
  const params = (body && body.params) || {};
  if (method === "initialize") return json({ jsonrpc: "2.0", id, result: mcpInitialize() });
  if (method === "notifications/initialized" || method === "initialized") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }
  if (method === "ping") return json({ jsonrpc: "2.0", id, result: {} });
  if (method === "tools/list") return json({ jsonrpc: "2.0", id, result: { tools: mcpTools() } });
  if (method === "tools/call") {
    const name = params.name;
    const data = readTool(name);
    if (!data) {
      return json({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{
            type: "text",
            text: JSON.stringify({
              ok: false,
              code: "AZCONSENT-DOOR",
              error: "Unknown or non-local tool. check-purpose stays on the local preview. This Worker did not execute it.",
              agent_path: FRAGGATE_CALL,
              catalog_mcp: CATALOG_MCP,
            }, null, 2),
          }],
        },
      });
    }
    if (name === "azconsent_skill" || name === "skill") {
      return json({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: SKILL }] } });
    }
    return json({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] } });
  }
  return json({
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: "Method not found. Use initialize, tools/list, tools/call." },
  });
}

function runtimeFetcher(env) {
  if (env && env.AZIEL_RUNTIME && typeof env.AZIEL_RUNTIME.fetch === "function") return env.AZIEL_RUNTIME;
  return null;
}

async function proxyDoor(request, url, env) {
  const dest = doorTargetUrl(url.pathname, request.url, env);
  if (!dest) return json({ ok: false, error: "not a door path", path: url.pathname, door: "fraggate" }, 404);
  const headers = new Headers();
  const pass = ["content-type", "accept", "authorization", "user-agent", "mcp-protocol-version", "mcp-session-id"];
  for (const name of pass) {
    const v = request.headers.get(name);
    if (v) headers.set(name, v);
  }
  if (!headers.has("user-agent") && !headers.has("User-Agent")) headers.set("User-Agent", "Mozilla/5.0 azconsent/0.1.0");
  const init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }
  try {
    const fetcher = runtimeFetcher(env);
    const res = fetcher ? await fetcher.fetch(dest, init) : await fetch(dest, init);
    const outHeaders = new Headers();
    const ctype = res.headers.get("content-type");
    if (ctype) outHeaders.set("content-type", ctype);
    for (const [k, v] of Object.entries(corsHeaders())) outHeaders.set(k, v);
    outHeaders.set("X-Aziel-Door", "proxy");
    outHeaders.set("X-Aziel-Door-Origin", dest);
    outHeaders.set("Cache-Control", "private, no-store");
    return new Response(res.body, { status: res.status, headers: outHeaders });
  } catch (exc) {
    return json({
      ok: false,
      error: "fraggate_proxy_failed",
      detail: String(exc && exc.message ? exc.message : exc).slice(0, 240),
      origin: dest,
      agent_path: FRAGGATE_CALL,
      door: "fraggate",
      slug: PRODUCT,
      note: "The proxy failed. Nothing was enabled on this Worker.",
    }, 502);
  }
}

export async function handleRuntimeApi(request, url, env) {
  const stripped = url.pathname.replace(/\/+$/, "") || "/";
  if (stripped === "/mcp") return handleMcp(request);

  const classified = classifyV1Path(url.pathname);
  if (classified.kind === "door") return proxyDoor(request, url, env);

  const path = stripped;
  const isApi = path === "/v1" || path.startsWith("/v1/") || path === "/openapi.json";
  if (!isApi) return null;

  if (classified.kind === "multi") {
    return json({
      ok: false,
      error: "not a local op",
      code: "NOT_LOCAL_OP",
      path: classified.path,
      note: "Local reads are a single /v1/{op} segment. FragGate and mesh paths proxy to aziel-runtime and do not increment downloads.",
    }, 404);
  }

  if (path === "/openapi.json" && request.method === "GET") return json(openapiSpec());
  if (path === "/v1" && request.method === "GET") {
    return json({
      ok: true,
      product: PRODUCT,
      version: VERSION,
      read_ops: READ_OPS,
      door: "fraggate",
      advisory_only: true,
      authorizes_action: false,
      kv_increment: false,
      note: DOOR_NOTE,
    });
  }
  if (request.method === "GET" && path === "/v1/health") return json(healthBody());
  if (request.method === "GET" && path === "/v1/skill") {
    return new Response(SKILL, {
      status: 200,
      headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "private, no-store", ...corsHeaders() },
    });
  }
  if (request.method === "GET" && path === "/v1/doctor") return json(doctorBody());
  if (request.method === "GET" && path === "/v1/limitation") {
    return json({ ok: true, product: PRODUCT, version: VERSION, author: AUTHOR, limitation: LIMITATION, advisory_only: true, authorizes_action: false });
  }
  if (request.method === "GET" && path === "/v1/describe") return json(describeBody());

  if (classified.kind === "local" && classified.op) {
    const op = classified.op;
    if (request.method === "GET" && !READ_OPS.includes(op)) {
      return json({ ...doorRefusal(op), hint: "Use the local AZConsent preview. GET does not enable this op." }, 405);
    }
    if (request.method === "POST") return json(doorRefusal(op), 400);
    if (request.method !== "GET") return json({ ok: false, code: "AZCONSENT-METHOD", note: "Method not allowed." }, 405);
  }

  return json({ error: "not found", product: PRODUCT, note: DOOR_NOTE }, 404);
}

export const RUNTIME_TEXT = { LIMITATION, MOTTO, VERSION, DOOR_NOTE };
