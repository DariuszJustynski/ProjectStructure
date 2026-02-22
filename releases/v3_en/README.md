# Project Structure Creator — Version 3 (EN)

English translation of Version 1 (Polish). A Node.js CLI tool that creates project directory and file structures from a pasted tree schema. This version includes two operation modes and an interactive welcome screen.

## Features

- Two operation modes:
  - **Mode 1** — Create from scratch (overwrites existing files)
  - **Mode 2** — Add layer (skips existing files and directories)
- Welcome screen with instructions and example structure
- Interactive console interface (CLI)
- Tab-based indentation for nesting depth detection

## Requirements

- Node.js (v14 or later)

## Usage

```bash
node app.js
```

### Workflow

1. Run `node app.js`.
2. The welcome screen displays available modes and an example structure.
3. Select a mode (1 or 2).
4. Enter the path to the parent directory (e.g. `C:/projects`).
5. Enter the project folder name.
6. Paste a tab-indented tree structure.
7. Type `END` on a new line to execute.

### Example Input

```
newsletter-app/
	public/
		index.html
		script.js
	subscribers.json
	server.js
	package.json
```

## Modes

### Mode 1 — Overwrite

Creates all directories and files. If a file already exists, it is overwritten with an empty file.

### Mode 2 — Append (Layer)

Creates only directories and files that do not already exist. Existing items are skipped and reported in the console.

## Version Lineage

This version is a direct English translation of **V1_PL** (`releases/v1_pl`). No functionality has been added or removed. All emojis and output formatting are preserved identically.

## License

MIT
