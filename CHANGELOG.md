# Changelog

## [1.5.5] - 2026-12-31

### Fixed

- `read-resource` prints the real size of a binary resource, instead of the longer size of its base64 text.

## [1.5.4] - 2026-12-29

### Fixed

- Requires @mcp-z/client 2.9.2 or later, so running the CLI's ES module build from node -e, node -p or a piped script no longer loads an older client that resolves from the current directory.
- `manifest validate` says that an installed package does not export `./server.json` instead of reporting it as not found.
- `--version` fails with the reason when the CLI's own `package.json` cannot be read, instead of printing `unknown`.

## [1.5.2] - 2026-12-29

### Fixed

- Importing the ES module build from node -e, node -p or a script piped to Node no longer resolves files and dependencies from the current directory (or crashes); it now behaves as it does from a script file.

## [1.5.0] - 2026-12-07

### Fixed

- Signing in by dynamic client registration now registers under the name `mcp-z`, so a server that refuses a registration without a name no longer rejects the sign-in. Requires `@mcp-z/client` 2.8.

## [1.4.1] - 2026-11-20

### Changed

- Servers now see the cli's own name (`@mcp-z/cli`) and real version as the client identity, instead of `mcp-cli-client` 1.0.0. Requires `@mcp-z/client` 2.7.

### Fixed

- Sign-ins saved by the cli in `.mcp-z/tokens.json` are no longer lost when an mcp-z server or another cli process writes the same file; a damaged file is reported with its path instead of being treated as empty. An older mcp-z server or cli that still rewrites the whole file can still overwrite entries, so upgrade the cli and the servers together.

## [1.4.0]

### Changed

- Uses `@mcp-z/client` 2.5, which stores sign-ins with keyv 6. Sign-ins saved by the previous version in `.mcp-z/tokens.json` are moved to the new format automatically on first use.

## [1.3.2] - 2026-11-16

### Fixed

- `call-tool` prints the content blocks as JSON when a tool succeeds with no text (for example an image or resource result), instead of printing nothing.
- `manifest validate` reports an error when an installed server's `server.json` is unreadable or invalid, instead of a "package not found" warning that let validation pass.
- Server discovery fails with the underlying error when a server directory cannot be read (for example a permissions error), instead of stopping early and later reporting the server as not found. A dangling `@scope` link in `node_modules` is skipped.
- Reading a scoped server (`@scope/name`) reports "not found" only when the package or its `server.json` is not installed; a permissions or other read error is now reported as itself. In the ESM build, scoped names previously always reported "not found" because package resolution failed internally; they now resolve.

## [1.3.1] - 2026-10-12

### Changed

The npm package excludes agent skill files. Install `mcp-z-cli` separately from Git with `npx skills add https://github.com/mcp-z/cli.git -s mcp-z-cli`; the README links to its repository guidance.

## [1.2.0] - 2026-09-07

### Added

- **`--protocol <legacy|auto|2026-07-28>` on every command that connects to a server** (`inspect`, `call-tool`, `read-resource`, `get-prompt`, `search`). Without the flag, or with `legacy`, the client performs the plain 2025 connect sequence, exactly as before. `auto` probes the server with a `server/discover` request first and connects at the newest revision the server offers, falling back to the 2025 sequence when the server cannot serve the modern era. `2026-07-28` pins that revision: a server that does not offer it fails the connect instead of silently downgrading.
- A friendly failure for a pinned connection that the server cannot serve — "The server does not speak protocol revision 2026-07-28 … Try `--protocol auto` …" — instead of the SDK's wire-level error. An invalid `--protocol` value fails immediately, naming the accepted ones.
- Library exports for the same mapping: `protocolToVersionNegotiation()`, `eraNegotiationError()`, `PROTOCOL_VALUES`, and the `ProtocolValue` type, for callers that drive the commands programmatically.

### Changed

- `--protocol` requires `@mcp-z/client` 2.2.0, which added the negotiation connect option; the declared range `^2.0.0` already permits it, so `package.json` is unchanged. Without the flag, every command behaves exactly as in 1.1.3.

## [1.1.3] - 2026-09-01

Documentation-only release: README formatting for consistency and clarity.

## [1.1.2] - 2026-09-01

### Changed

- Usage errors and failed commands now exit with a dedicated error code (23) instead of inheriting whatever the argument parser or the error path produced.

## [1.1.1] - 2026-09-01

### Changed

- The CLI no longer uses commander. Argument parsing is now strict — an unknown flag is a usage error naming the command's usage line — and each command's module loads only when that command runs, so unrelated dependencies no longer slow down startup.

## [1.1.0] - 2026-09-01

Internal-only release: test scripts refactored and `.depcheckrc` updated. No consumer-visible changes.

## [1.0.8] - 2026-09-01

Internal-only release: `@mcp-z/client` dependency upgrade and `get-port` pinned.

## [1.0.7] - 2026-09-01

### Changed

- `manifest generate` transport-type handling improved, and the `@mcp-z/client` dependency moved to 1.0.8.

## [1.0.6] - 2026-09-01

### Removed

- `manifest generate` no longer emits the streamable-http transport entry.

## [1.0.5] - 2026-09-01

### Fixed

- Config file lookup fixed: `inspect`, `search`, and `up` now resolve the config through a single `find-config-path` helper instead of divergent per-command logic.

## [1.0.4] - 2026-09-01

Internal-only release: build warnings fixed.

## [1.0.3] - 2026-09-01

### Changed

- `engines.node` raised to `>=20`.

## [1.0.2] - 2026-09-01

Internal-only release: dependency upgrades.

## [1.0.1] - 2026-09-01

### Added

- The command functions (`callToolCommand`, `getPromptCommand`, `inspectCommand`, `readResourceCommand`) are now exported from the package entry, so scripts can drive the CLI programmatically without spawning a process.

### Changed

- Path resolution refactored.

## [1.0.0] - 2025-12-29

Initial release.
