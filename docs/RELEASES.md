# Release Information

## Available Versions

### V3_EN — Full Version (English)

**Location:** `releases/v3_en/`

Full version of the CLI tool with two operation modes: overwrite and append layer. Includes a welcome screen with instructions, example structure, and mode selection. All console messages use emoji icons for readability.

**Run:**

```bash
cd releases/v3_en
node app.js
```

---

### V4_EN — Simplified Version (English)

**Location:** `releases/v4_en/`

Simplified version of the tool with a single operation mode (always overwrites). No welcome screen — the program directly prompts for path and project name. Minimal console messages.

**Run:**

```bash
cd releases/v4_en
node app.js
```

---

## Polish Versions

The Polish originals (V1_PL and V2_PL) are available in a separate repository:

- V1_PL (source for V3_EN)
- V2_PL (source for V4_EN)

Version mapping details: [VERSION_MAP.md](VERSION_MAP.md)

## Version Independence

Each version is fully self-contained and can be used independently. Copy the desired version directory to any location and run `node app.js`.
