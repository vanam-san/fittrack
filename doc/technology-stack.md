# FitTrack technology stack and dependencies

The desktop app uses Go, Wails, and SQLite. The WebView runs a Vue and TypeScript frontend built with Vite. Tailwind CSS and shadcn-vue provide UI styling and components. ECharts renders analytics.

## Runtimes and tooling

- Go baseline 1.26.0 from the module directive. CI reads this directive.
- Bun 1.4.5 from the frontend manifest. The Node.js engine constraint is `^24.0.0 || ^26.0.0`. CI selects Node.js 26 without a patch pin.
- CI installs the Wails CLI at the version selected by the Go module.
- The checked-in query headers record sqlc v1.31.1. The config uses schema version 2 and has no sqlc executable pin.
- Native build tasks use Taskfile schema 3. The release workflow targets Windows 2025, macOS 15, and Ubuntu 24.04 runner images.

## Go modules

Module versions below are recorded in [go.mod](../go.mod). Checksums are maintained in [go.sum](../go.sum).

| Module | Version | Requirement |
| --- | --- | --- |
| `github.com/wailsapp/wails/v3` | `v3.1.0` | Direct |
| `golang.org/x/sys` | `v0.49.0` | Direct |
| `modernc.org/sqlite` | `v1.63.0` | Direct |
| `github.com/coder/websocket` | `v1.8.14` | Indirect |
| `github.com/dustin/go-humanize` | `v1.1.0` | Indirect |
| `github.com/ebitengine/purego` | `v0.11.1` | Indirect |
| `github.com/go-ole/go-ole` | `v1.3.0` | Indirect |
| `github.com/godbus/dbus/v5` | `v5.2.2` | Indirect |
| `github.com/google/uuid` | `v1.6.0` | Indirect |
| `github.com/mattn/go-isatty` | `v0.0.24` | Indirect |
| `github.com/ncruces/go-strftime` | `v1.1.0` | Indirect |
| `github.com/remyoudompheng/bigfft` | `v0.0.0-20230129092748-24d4a6f8daec` | Indirect |
| `golang.org/x/term` | `v0.46.0` | Indirect |
| `modernc.org/libc` | `v1.80.1` | Indirect |
| `modernc.org/mathutil` | `v1.7.1` | Indirect |
| `modernc.org/memory` | `v1.12.1` | Indirect |

## Frontend packages

Direct requirements come from [package.json](../frontend/package.json). [bun.lock](../frontend/bun.lock) records these resolutions and the transitive dependency graph.

| Package | Declared | Resolved | Requirement |
| --- | --- | --- | --- |
| `@vueuse/core` | `15.0.0` | `15.0.0` | Runtime |
| `@wailsio/runtime` | `3.1.0` | `3.1.0` | Runtime |
| `class-variance-authority` | `0.7.1` | `0.7.1` | Runtime |
| `cn` | `0.5.2` | `0.5.2` | Runtime |
| `echarts` | `6.0.0` | `6.0.0` | Runtime |
| `lucide-vue-next` | `1.0.0` | `1.0.0` | Runtime |
| `reka-ui` | `2.11.0` | `2.11.0` | Runtime |
| `shadcn-vue` | `2.9.0` | `2.9.0` | Runtime |
| `tw-animate-css` | `1.4.0` | `1.4.0` | Runtime |
| `vue` | `3.5.46` | `3.5.46` | Runtime |
| `@commitlint/cli` | `21.2.2` | `21.2.2` | Development |
| `@commitlint/config-conventional` | `21.2.2` | `21.2.2` | Development |
| `@tailwindcss/vite` | `4.3.5` | `4.3.5` | Development |
| `@types/node` | `26.6.6` | `26.6.6` | Development |
| `@vitejs/plugin-vue` | `6.0.11` | `6.0.11` | Development |
| `@vue/test-utils` | `2.6.0` | `2.6.0` | Development |
| `eslint` | `10.15.0` | `10.15.0` | Development |
| `eslint-plugin-vue` | `10.12.1` | `10.12.1` | Development |
| `happy-dom` | `21.0.4` | `21.0.4` | Development |
| `prettier` | `3.10.1` | `3.10.1` | Development |
| `tailwindcss` | `4.3.5` | `4.3.5` | Development |
| `typescript` | `5.9.3` | `5.9.3` | Development |
| `typescript-eslint` | `8.73.0` | `8.73.0` | Development |
| `vite` | `8.3.8` | `8.3.8` | Development |
| `vitest` | `5.1.1` | `5.1.1` | Development |
| `vue-eslint-parser` | `10.4.0` | `10.4.0` | Development |
| `vue-tsc` | `3.3.14` | `3.3.14` | Development |
