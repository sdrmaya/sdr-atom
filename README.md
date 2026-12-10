# SDR Atom — Claude × After Effects

A small, dependency-free MCP server that lets Claude (Claude Desktop, Claude Code) or Codex **read, edit and visually check Adobe After Effects projects** on macOS — an open, self-hosted alternative to paid "AI agent inside After Effects" plugins. It runs on your existing Claude/ChatGPT plan; no credits, no network calls.

Built by **Serdar Özen** — Animation Director & Motion Designer · [behance.net/sdr](https://behance.net/sdr)

## What it can do

| Tool | What it does |
|---|---|
| `ae_status` | AE version, open project, active comp, selected layers |
| `ae_project_overview` | All comps, footage (incl. missing files) and folders |
| `ae_comp_details` | Layers, parents, effects, text; keyframes, expressions and **expression errors** |
| `ae_run_jsx` | Runs ExtendScript inside **one undo group** — a single Cmd+Z reverts it |
| `ae_preview_frame` | Renders a frame and returns it as an image so the AI can check its own work |
| `ae_checkpoint` | Save / list / restore project checkpoints |
| `ae_snippet` | Save reusable scripts as your own "skills" and run them by name |
| `ae_effect_info` | Built-in effect atlas (277 effects, AE 2026): matchNames and every parameter, so the AI never guesses |
| `ae_effect_probe` | Reads any installed effect/plugin live (Deep Glow, Saber, Trapcode…) and adds it to your atlas |
| `ae_recipes` | Tested effect recipes and scripting pitfalls (`knowledge/TARIFLER.md`); the AI appends new ones |
| `ae_render` / `ae_render_status` | Background renders without undo groups or client timeouts |

Example prompts: *"Make 'SDR' come in letter by letter from below, then slam 'ATOM' in with scale and one bounce"* · *"Find and fix the expression errors in this comp"* · *"Build a wiggle rig on the logo controlled by sliders"*.

## Install

**Requirements:** macOS, Adobe After Effects (2023+ tested on 2026 / 26.5).

1. In After Effects: **Settings → Scripting & Expressions → enable "Allow Scripts to Write Files and Access Network"**.
2. Pick your client:
   - **Claude Desktop:** download `sdr-atom.mcpb` from Releases and double-click it → Install.
   - **Claude Code:** `claude mcp add sdr-atom -- node /path/to/server/index.js`
   - **Codex:** `codex mcp add sdr-atom -- node /path/to/server/index.js`
   - **Gemini CLI:** see below.
3. On first use macOS asks whether the app may control After Effects — allow it (System Settings → Privacy & Security → Automation).

### Gemini CLI

The `.mcpb` file is for Claude Desktop only; Gemini CLI runs the server straight from the repo. The Gemini web/mobile app cannot run local MCP servers.

1. Install [Node.js](https://nodejs.org) (the server has no npm dependencies).
2. Download this repo (**Code → Download ZIP**) and unzip it somewhere permanent.
3. Add the server:
   ```bash
   gemini mcp add sdr-atom node /path/to/sdr-atom/server/index.js
   ```
   or add it to `~/.gemini/settings.json` by hand:
   ```json
   {
     "mcpServers": {
       "sdr-atom": { "command": "node", "args": ["/path/to/sdr-atom/server/index.js"] }
     }
   }
   ```
4. Start `gemini` and run `/mcp` — the `ae_*` tools should be listed. Ask it to call `ae_status` with After Effects open.
5. macOS will ask whether your terminal may control After Effects — allow it.

Notes: tested with Claude, not yet with Gemini. The tools work in any MCP client, but the Claude skill (`sdr-ae-craft`) is not read by Gemini; point it at `ae_recipes` and `knowledge/EFEKT_KULLANIM_REHBERI.md` instead. Long renders are fine (`ae_render` returns at once); if another call times out, raise `toolExecutionTimeout` in Gemini CLI's settings.

## How it works

The server writes the requested ExtendScript to `~/Library/Application Support/sdr-atom/tmp/`, wraps it in an undo group and a JSON serializer, and runs it in the running After Effects instance via `osascript` → `DoScript`. Results come back through a file. Checkpoints, snippets and a debug log live in the same folder. Nothing leaves your machine except what your AI client itself sends to its model provider.

## Build the .mcpb

```bash
npx @anthropic-ai/mcpb pack . sdr-atom.mcpb
```

## License

MIT

- `knowledge/EFEKT_KULLANIM_REHBERI.md` — her efekt ne işe yarar, etkili ayarlar, kombinasyon tarifleri (Kramer/Video Copilot, Texturelabs, SonduckFilm teknikleri, eklentisiz).
