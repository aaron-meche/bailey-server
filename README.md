# Bailey AI Server

Written by Aaron Meche  
Created on May 4, 2026

Bailey AI Server is a small REST API for sending prompts to AI models through
[`rueter-ai`](https://www.npmjs.com/package/rueter-ai). The project is focused
on the server first: accept a prompt over HTTP, route it through the configured
AI model workflow, and return the result as JSON.

## Project Scope

This repository is currently the server side of Bailey AI. A local client may be
added later, but the immediate goal is to build a reliable API server that can
run on a separate machine.

The server should:

1. Accept HTTP `POST` requests containing a prompt.
2. Validate the request body.
3. Authenticate the request before running model calls.
4. Pass the prompt into `rueter-ai`.
5. Return the model response as JSON.

## Why POST

Prompts should use `POST`, not `GET`.

`GET` requests are better for reading public resources and often end up in
browser history, logs, caches, and URLs. Prompts may contain private clipboard
text, so they belong in a JSON request body sent with `POST`.

## API Contract

### `POST /prompt`

Request:

```json
{
  "prompt": "Summarize this text..."
}
```

Response:

```json
{
  "result": {
    "res": "Summary text...",
    "cost": {
      "model": "model-name",
      "input": "0.000000",
      "output": "0.000000",
      "total": "0.000000"
    }
  }
}
```

Errors should also return JSON:

```json
{
  "error": "Missing prompt"
}
```

## Configuration

Environment variables should be loaded from `.env`.

Recommended variables:

```bash
PORT=8080
BAILEY_SERVER_TOKEN=long-random-shared-secret
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
GEMINI_API_KEY=your-gemini-key
GROK_API_KEY=your-grok-key
```

Only the provider keys required by the configured models need to be present.

## Security Notes

This server can trigger paid API calls, so it should not be exposed publicly
without basic protection.

Minimum security before port forwarding:

1. Require a shared secret, such as `Authorization: Bearer <token>`.
2. Use HTTPS through a reverse proxy, tunnel, VPN, or other TLS layer.
3. Keep API keys only on the server machine.
4. Add simple request size limits so very large prompts cannot be posted.
5. Add basic rate limiting before the server is reachable from the internet.

Custom encrypt/decrypt logic is not the first tool to reach for. Use HTTPS/TLS
for transport encryption, then use a bearer token for simple authentication.

## Request Flow

The intended server flow is:

1. Receive `POST /prompt`.
2. Check authentication.
3. Parse the JSON body.
4. Extract `prompt`.
5. Run the prompt through the configured `rueter-ai` model or workflow.
6. Return the result JSON.

Future versions may add multi-model orchestration, specialist subagents, and a
final consensus model. Those details should stay behind the same REST endpoint
so the client does not need to know how the model workflow works internally.

## Development

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm run start:server
```

Example request:

```bash
curl -X POST http://localhost:8080/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt":"What is Bailey AI Server?"}'
```

## Near-Term TODO

1. Initialize the chosen `rueter-ai` model from environment variables.
2. Add bearer-token authentication.
3. Add request body size limits.
4. Add a health check endpoint.
5. Decide how model selection and consensus should be configured.
