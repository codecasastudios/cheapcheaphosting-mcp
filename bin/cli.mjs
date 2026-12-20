#!/usr/bin/env node
// Zero-dependency stdio-to-Streamable-HTTP MCP bridge for CheapCheapHosting.
// Forwards newline-delimited JSON-RPC from stdin to https://cheapcheaphosting.com/mcp.

import readline from "node:readline";

const VERSION = "1.3.0";
const MCP_URL = (process.env.CCH_MCP_URL || "https://cheapcheaphosting.com/mcp").trim();
const API_KEY = (process.env.CCH_API_KEY || process.env.CHEAPCHEAPHOSTING_API_KEY || "").trim();

const arg = process.argv[2];
if (arg === "--version" || arg === "-v") {
  process.stdout.write(VERSION + "\n");
  process.exit(0);
}
if (arg === "--help" || arg === "-h") {
  process.stderr.write(
    "cheapcheaphosting-mcp v" + VERSION + "\n" +
    "Stdio-to-Streamable-HTTP MCP bridge for " + MCP_URL + "\n\n" +
    "Env vars:\n" +
    "  CCH_API_KEY   Optional Bearer API key (cch_...) for site management & deploys\n" +
    "  CCH_MCP_URL   Override MCP endpoint (default: https://cheapcheaphosting.com/mcp)\n"
  );
  process.exit(0);
}

let sessionId = null;

async function forwardLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed = null;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    process.stdout.write(JSON.stringify({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: " + err.message }
    }) + "\n");
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "User-Agent": "cheapcheaphosting-mcp/" + VERSION
  };
  if (API_KEY) headers["Authorization"] = "Bearer " + API_KEY;
  if (sessionId) headers["MCP-Session-Id"] = sessionId;

  try {
    const res = await fetch(MCP_URL, {
      method: "POST",
      headers,
      body: trimmed
    });

    const newSession = res.headers.get("mcp-session-id");
    if (newSession) sessionId = newSession;

    if (res.status === 202 || res.status === 204) return;

    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    const text = await res.text();
    if (!text.trim()) return;

    if (contentType.includes("text/event-stream")) {
      for (const rawLine of text.split(/\r?\n/)) {
        if (!rawLine.startsWith("data:")) continue;
        const payload = rawLine.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        process.stdout.write(payload + "\n");
      }
      return;
    }

    // Standard JSON-RPC response
    try {
      const json = JSON.parse(text);
      process.stdout.write(JSON.stringify(json) + "\n");
    } catch {
      if (parsed && parsed.id !== undefined) {
        process.stdout.write(JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id,
          error: { code: -32603, message: "Upstream HTTP " + res.status + ": " + text.slice(0, 300) }
        }) + "\n");
      }
    }
  } catch (err) {
    if (parsed && parsed.id !== undefined) {
      process.stdout.write(JSON.stringify({
        jsonrpc: "2.0",
        id: parsed.id,
        error: { code: -32603, message: "Bridge network error: " + (err?.message || String(err)) }
      }) + "\n");
    }
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let chain = Promise.resolve();

rl.on("line", (line) => {
  chain = chain.then(() => forwardLine(line));
});

rl.on("close", () => {
  chain.finally(() => process.exit(0));
});
