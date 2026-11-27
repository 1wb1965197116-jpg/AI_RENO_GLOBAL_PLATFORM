# AI Global Platform Pro

A unified dashboard for the AI projects owned by `1wb1965197116-jpg`.

## What this platform does
- Provides one searchable catalog for the inventoried projects.
- Links to existing independently deployed Render applications.
- Groups projects by category and deployment state.
- Provides a rate-limited HTTP reachability test for deployed app URLs.
- Clearly distinguishes a reachable homepage from a fully verified application.

## Run locally
Requires Node.js 22 or newer.

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Deploy on Render
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/health`

## Important verification limits
The test center checks only whether each deployed URL responds over HTTP. It does not prove authentication, AI provider credentials, database persistence, payment workflows, or each application's business logic. Those need dedicated tests and correctly configured secrets. Never put API keys in this repository.

Existing apps remain independently deployed. This dashboard is the central launchpad and integration layer; it does not silently copy or overwrite the source code of those projects.
