# FitTrack architecture

The Go executable embeds the Vite bundle and serves it to the desktop WebView. FitTrack stores tracking data locally in SQLite.

```mermaid
flowchart TD
  Startup["Go startup and Wails host"] -->|serves embedded frontend| UI["Vue features in the desktop WebView"]
  Startup -->|initializes storage| Storage["SQLite connection and migrations"]
  Startup -->|registers| Desktop["Go desktop services"]
  UI --> Client["TypeScript service wrappers"]
  Client --> Bindings["Generated Wails bindings"]
  Bindings --> Desktop
  Desktop --> Domain["Workouts, nutrition, weight, analytics, and settings"]
  Domain --> Queries["sqlc queries and database transactions"]
  Queries --> Storage
  Desktop --> Files["Import, export, backup, and restore"]
  Files --> Storage
  Files --> Portable["Local CSV, JSON, and SQLite files"]
```

- [main.go](../main.go) resolves desktop storage paths, opens the database, and registers Wails services.
- The frontend calls Go through wrappers in [frontend/src/services](../frontend/src/services). Go services in [internal/desktop](../internal/desktop) connect the UI to domain operations and native file dialogs.
- [sqlc.yaml](../sqlc.yaml) generates typed Go queries from SQL sources and migrations in [internal/database](../internal/database). The same storage package manages portable files and recovery snapshots.
