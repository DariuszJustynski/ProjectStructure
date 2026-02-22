# Project Structure Creator — Version 4 (EN)

English translation of Version 2 (Polish). A simplified Node.js CLI tool that creates project directory and file structures from a pasted tree schema. This version operates in a single mode — always overwrites existing files.

## Features

- Single operation mode — always overwrites existing files
- Console interface (CLI)
- Tab-based indentation for nesting depth detection
- File/directory distinction based on the presence of a dot (`.`) in the name

## Requirements

- Node.js (v14 or later)

## Usage

```bash
node app.js
```

### Workflow

1. Run `node app.js`.
2. Enter the path to the parent directory (e.g. `C:/projects`).
3. Enter the project folder name.
4. Paste a tab-indented tree structure.
5. Type `END` on a new line to execute.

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

## Differences from Version 3

| Aspect | V3 (EN of V1) | V4 (EN of V2) |
|---|---|---|
| Operation modes | Two (overwrite + append) | Single (overwrite) |
| Welcome screen | Yes | None |
| Existing file handling | Mode-dependent (overwrite or skip) | Always overwrites |
| Functions | `createStructureOverwrite`, `createStructureAppend` | `createStructure` |

## Version Lineage

This version is a direct English translation of **V2_PL** (`releases/v2_pl`). No functionality has been added or removed.

## License

MIT
