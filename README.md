# Flatiron Real Estate

Next.js app for Flatiron Realty Capital.

## Requirements

- **Node.js** 18.17 or later (recommend 20.x LTS)

## Install

```bash
npm install
```

## Development

Run the dev server (with hot reload):

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).  
To bind to localhost only (avoids network interface errors in some environments):

```bash
npx next dev --hostname 127.0.0.1
```

## Build

Production build:

```bash
npm run build
```

## Run production build

After building:

```bash
npm start
```

Serves on **port 3030** → [http://localhost:3030](http://localhost:3030).

## If you see a 404

1. **Use the URL from the terminal** – Dev may start on 3001 or 3002 if 3000 is in use. Open the **exact** URL shown (e.g. `http://127.0.0.1:3001`).

2. **Run only one dev server** – Stop any other `next dev` processes, then:
   ```bash
   rm -rf .next
   npm run dev
   ```
   Open the URL printed (e.g. `http://127.0.0.1:3000`).

3. **Use Webpack instead of Turbopack** – `npm run dev` uses Webpack so the root route compiles reliably. If you prefer Turbopack: `npm run dev:turbo`.

4. **File watcher limits (macOS)** – If you see "EMFILE: too many open files":
   ```bash
   ulimit -n 10240
   npm run dev
   ```

## Figma MCP (design → code)

Use your Figma designs in Cursor so the AI can match specs and generate components from your files.

### 1. One-time setup

- **Figma Desktop** – Install the [Figma Desktop app](https://www.figma.com/downloads/) and keep it updated.
- **Cursor** – Figma MCP is already in your Cursor config (`~/.cursor/mcp.json`) at `http://127.0.0.1:3845/mcp`. No change needed unless you use a different URL.

### 2. Each time you want to use Figma with this project

1. Open your **Figma Design file** in the **Figma Desktop app** (not the browser).
2. Turn on **Dev Mode** – toolbar toggle (bottom right when nothing is selected).
3. In the **right sidebar**, enable the **MCP server**.
4. Copy the server URL if Figma shows it (usually `http://127.0.0.1:3845/mcp`).
5. In Cursor, open this project and chat or use Composer; the Figma MCP tools will use your **current selection** in the Figma file.

### 3. Using it

- **Selection-based** – Select a frame or component in Figma, then in Cursor ask to “build this component” or “match this design.” The MCP server sends the selected layer so the AI can align code to your design.
- If Cursor shows a Figma MCP error, check that Figma Desktop is open, Dev Mode is on, and MCP is enabled in the sidebar. Restart Cursor if you just enabled MCP.

### Alternative: Remote MCP (browser Figma)

If you use Figma in the browser instead of the desktop app, you can use the [remote Figma MCP server](https://help.figma.com/hc/en-us/articles/35281350665623) (OAuth). Add that server in Cursor settings instead of or in addition to the desktop URL.

---

## Scripts

| Script       | Description                              |
|-------------|------------------------------------------|
| `npm run dev` | Dev server (Webpack), port 3000 or next free |
| `npm run dev:turbo` | Dev with Turbopack                    |
| `npm run build` | Production build                      |
| `npm start` | Production server on port 3030            |
| `npm run lint` | ESLint                                |
