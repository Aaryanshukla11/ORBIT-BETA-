<div align="center">

<img src="./apps/ui-tars/resources/icon.png" width="128" height="128" alt="Orbit Beta Logo" />

# 🪐 ORBIT BETA
### *Sovereign Autonomous Desktop GUI & Specialist AI Agent*

[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS-lightgrey.svg?style=for-the-badge&logo=windows)](https://github.com/Aaryanshukla11/ORBIT---APP)
[![Privacy First](https://img.shields.io/badge/Telemetry-0%25%20(Completely%20Disabled)-success.svg?style=for-the-badge)](https://github.com/Aaryanshukla11/ORBIT---APP)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Electron](https://img.shields.io/badge/Electron-34.x-47848F.svg?style=for-the-badge&logo=electron)](https://www.electronjs.org/)

**Developed & Maintained by [Aryan kumar](https://github.com/Aaryanshukla11)**

<br/>

<p align="center">
  <b>Orbit Beta</b> is a next-generation sovereign desktop agent that controls your computer, automates real-world software, and executes complex data workflows using a <b>4-Tier Hybrid Execution Architecture</b>: blending deterministic local macros, Windows UI Automation (UIA), native Excel COM/SafeArray automation, and Multimodal Vision-Language Models (VLM).
</p>

[Key Features](#-key-features) •
[Architecture](#-hybrid-architecture) •
[Setup & Installation](#-complete-setup-guide) •
[Environment Configuration](#-environment--model-configuration) •
[Running & Building](#-running--building) •
[Troubleshooting](#-troubleshooting)

</div>

---

## 🌟 Key Features

### ⚡ 4-Tier Execution Router (`runAgent`)
- **Tier 0 — Fast-Path Macros (`OrbitMacroEngine`):** Instant deterministic execution for common tasks (Notepad write, Calculator math, browser search/URL open, blank Excel launch) via `FastInputServer` with **0 VLM tokens**.
- **Domain Specialists (`Excel` & `Browser`):**
  - **Excel Specialist:** Generates and modifies workbooks via `AiExcelPlanner` / `UniversalDatasetPlanner`, 2D SafeArray COM matrix injection, and `ExcelMcpBridge` (`excelcli.exe`), with independent `MathOracle` verification and `TransactionalWorkspace` shadow backups.
  - **Browser Specialist:** Connects via CDP / Playwright (`PlaywrightBrowserBridge`) to installed Chrome or Edge for fast DOM-aware browsing.
- **Tier 1 — Native Windows UIA (`Tier1Interceptor` + `CheckpointVerifier`):** Resolves atomic actions (`click`, `double_click`, `set_text`, `focus_window`) directly against the Windows UI Automation tree in ~200ms and verifies postconditions without screenshots.
- **Tier 2 — Multimodal VLM Loop (`GUIAgent`):** Falls back to screenshot-grounded VLM reasoning with `[0, 1000]` coordinate grid overlays, DPI-aware coordinate resolution, SoM visual markers, continuous experience memory (`OrbitExperienceEngine`), and automatic stagnation loop breaking.

### 🌐 Cross-Device Loopback & Web Bridge
- Built-in authenticated HTTP + SSE bridge server (`127.0.0.1:5182`, fallback `5183+`) with 32-byte session tokens and `Origin`/`Host` validation, paired with a browser `webBridge` polyfill for controlling or inspecting Orbit from a web browser.

### 🔒 Zero-Telemetry Local Sovereignty
- All telemetry beacons and automatic remote updates are disabled.
- Settings (`orbit.setting.json`), learned skills (`orbit_experience/experience_store.json`), and run evidence (`runs/T0-*`) remain strictly on your local machine.

---

## 🏛️ Hybrid Architecture

```text
                              ┌──────────────────────────────────┐
                              │     User Natural Language Prompt │
                              └─────────────────┬────────────────┘
                                                │
                                 [ 4-Tier Task Router (runAgent) ]
                                                │
         ┌──────────────────────┬───────────────┴───────────────┬──────────────────────┐
         ▼                      ▼                               ▼                      ▼
┌─────────────────┐   ┌───────────────────┐          ┌───────────────────┐   ┌───────────────────┐
│ Tier 0: Macros  │   │ Domain Specialists│          │ Tier 1: Native UIA│   │ Tier 2: VLM Loop  │
│ (FastInput)     │   │ (Excel COM / CDP) │          │ (UIA + Checkpt)   │   │ (GUIAgent + Grid) │
└────────┬────────┘   └─────────┬─────────┘          └─────────┬─────────┘   └─────────┬─────────┘
         │                      │                              │                       │
         └──────────────────────┴───────────────┬──────────────┴───────────────────────┘
                                                ▼
                         ┌──────────────────────────────────────────────┐
                         │ FastInputServer.exe / NutJS / Browser / COM  │
                         └──────────────────────────────────────────────┘
```

---

## 🛠️ Complete Setup Guide

### 1. Prerequisites

| Requirement | Version / Details | Required For |
| :--- | :--- | :--- |
| **Node.js** | `>= 20.x` (tested on `v22.18.0`) | All builds and runtime |
| **pnpm** | `9.10.0` (`npm install -g pnpm@9.10.0` or `corepack enable`) | Workspace package management |
| **Operating System** | **Windows 10/11** (full features) or macOS | Desktop & native operators |
| **Microsoft Excel** | Excel 2016+ Desktop (Windows) | Excel Specialist COM automation |
| **Chrome or Edge** | Latest stable browser | Browser Operator / CDP Specialist |
| **.NET Framework 4.x** | Built into Windows 10/11 | Optional: recompiling `FastInputServer.cs` |

> **Windows Tip:** Avoid spaces or OneDrive cloud-sync locks if possible when cloning, or pause OneDrive syncing during `pnpm install` for much faster dependency extraction.

---

### 2. Clone & Install Dependencies

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Aaryanshukla11/ORBIT---APP.git
   cd ORBIT---APP
   ```

2. **Install all workspace dependencies:**
   ```bash
   pnpm install
   ```

3. **Build the internal workspace packages required by Orbit Desktop:**
   ```bash
   pnpm --filter "UI-TARs-desktop^..." build
   ```
   > **Note:** Running the filtered build ensures all 13 internal dependencies (`@UI-TARs/sdk`, `@UI-TARs/shared`, `@UI-TARs/electron-ipc`, `@UI-TARs/operator-nut-js`, `@UI-TARs/operator-browser`, etc.) compile cleanly into `dist/` without getting blocked by unrelated standalone benchmark/MCP packages.

---

### 3. Optional Native Tooling Setup (Windows)

#### A. Excel Specialist CLI (`excelcli.exe`)
Because `tools/` binaries exceed GitHub's standard file size limits (`~181 MB`), `excelcli.exe` is excluded from Git. To enable the Excel Specialist (`ExcelMcpBridge`):

1. Download **ExcelMcp CLI** (`excelcli.exe` / `ExcelMcp-CLI.zip` v2.4.1+) from [sbroenne/mcp-server-excel Releases](https://github.com/sbroenne/mcp-server-excel/releases).
2. Place `excelcli.exe` at:
   ```text
   tools/excel-mcp/excelcli.exe
   ```
3. Verify it runs:
   ```powershell
   .\tools\excel-mcp\excelcli.exe --version
   ```

#### B. Native Win32 Input Daemon (`FastInputServer.exe`)
`apps/ui-tars/resources/FastInputServer.exe` is already bundled in the repository. If you modify `scripts/FastInputServer.cs`, recompile it with:
```powershell
.\scripts\compile_fast_server.ps1
```

---

## ⚙️ Environment & Model Configuration

You can configure your Vision-Language Model (VLM) **either via a `.env` file** or **directly inside the Orbit Desktop Settings UI** (stored in `%APPDATA%\UI-TARs-desktop\orbit.setting.json`).

### Option 1: Using a `.env` File (Recommended for Dev)

Create a `.env` file in the repository root (`.env` is gitignored):

```env
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL_NAME=gpt-4o

# --- OR Custom / OpenAI-Compatible VLM Provider (Ollama, vLLM, Hugging Face, VolcEngine) ---
# VLM_PROVIDER=OpenAI
# VLM_BASE_URL=http://localhost:11434/v1
# VLM_API_KEY=ollama
# VLM_MODEL_NAME=qwen2.5-vl

# Optional: Fixed token for the local HTTP/SSE Bridge Server (defaults to random 32-byte hex)
# ORBIT_BRIDGE_TOKEN=your_custom_bridge_token
```

> **Important:** For OpenAI, always set the base URL to `https://api.openai.com/v1` (not `https://platform.openai.com/v1`).

### Option 2: In-App Settings UI

1. Launch Orbit Beta.
2. Open **Settings** from the sidebar.
3. Configure **VLM Provider**, **VLM Base URL**, **VLM API Key**, and **VLM Model Name**.
4. Click **Check Model Availability** to verify connectivity before running tasks.

### Supported Model Providers
- **OpenAI:** `gpt-4o`, `gpt-4o-mini`, `o1`, `o3`
- **Hugging Face Endpoints:** `Hugging Face for UI-TARS-1.0` / `UI-TARS-1.5`
- **VolcEngine Ark:** `Doubao-1.5-UI-TARS` / `Doubao-1.5-thinking-vision-pro`
- **Local / Self-Hosted (OpenAI-Compatible):** Ollama, vLLM, LM Studio

---

## 🚀 Running & Building

### Start in Development Mode
Run from the repository root:
```bash
pnpm run dev:orbit
```
This starts:
- **Vite Renderer Dev Server:** `http://localhost:5173` (hot reload)
- **Electron Main & Preload Watch Build:** `apps/ui-tars/dist/`
- **Localhost Bridge Server:** `http://127.0.0.1:5182` (auto-increments to `5183+` if busy)

### Useful Workspace Scripts

| Command | Description |
| :--- | :--- |
| `pnpm run dev:orbit` | Launch Orbit Beta in dev mode with hot reload |
| `pnpm --filter UI-TARs-desktop start` | Preview the built production bundle via Electron |
| `pnpm --filter UI-TARs-desktop build:dist` | Compile production `dist/` (main, preload, renderer) |
| `pnpm --filter UI-TARs-desktop package` | Package unpacked Electron app into `apps/ui-tars/out/` |
| `pnpm --filter UI-TARs-desktop make` | Build OS installers (Squirrel Windows / DMG macOS) |
| `pnpm --filter UI-TARs-desktop test` | Run Vitest unit test suites |

---

## 🧩 Repository Structure

```text
ORBIT---APP/
├── apps/
│   └── ui-tars/                    # Orbit Beta Electron + React desktop app
│       ├── resources/              # App icons, FastInputServer.exe, Win32InputServer.exe
│       └── src/
│           ├── main/               # Electron main, 4-tier router, IPC, bridges, specialists
│           ├── preload/            # ContextBridge (window.electron, window.zustandBridge)
│           └── renderer/           # React 19 UI, Zustand stores, IndexedDB persistence
├── packages/
│   ├── ui-tars/                    # @UI-TARs/sdk, action-parser, electron-ipc, operators, shared
│   ├── agent-infra/                # @agent-infra/browser, browser-use, logger, mcp-*, search
│   └── common/                     # @common/configs, @common/electron-build
├── scripts/                        # Native C# server source, compile scripts, capture helpers
├── package.json                    # Monorepo scripts & engines
├── pnpm-workspace.yaml             # pnpm workspace packages
└── turbo.json                      # Turborepo task pipeline
```

---

## 🔧 Troubleshooting

- **`Error: Port 5173 is already in use`:** Another Vite / Orbit instance is already running (`strictPort: true`). Close the other terminal or kill lingering `electron.exe` / `node.exe` dev processes before running `pnpm run dev:orbit`.
- **`excelcli.exe not found`:** Ensure `excelcli.exe` is placed at `tools/excel-mcp/excelcli.exe` and Microsoft Excel Desktop is installed on Windows.
- **403 / 404 from OpenAI endpoint:** Check that your Base URL is `https://api.openai.com/v1` and not `platform.openai.com`.
- **Workspace `ERR_PNPM_ENOENT` on Windows:** Make sure you are running `pnpm@9.10.0` (matches `packageManager` in `package.json`). If interrupted mid-install, re-run `pnpm install --prefer-offline`.

---

## 📄 License

This project is licensed under the **Apache 2.0 License**.

<div align="center">
  <b>Built by <a href="https://github.com/Aaryanshukla11">Aryan Kumar</a></b>
</div>
