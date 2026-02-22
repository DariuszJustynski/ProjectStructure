# Changelog

## V4_EN — `releases/v4_en`

English translation of V2_PL. Simplified version of the tool.

### Characteristics

- Single operation mode — always overwrites existing files.
- No welcome screen or mode selection.
- One function (`createStructure`) instead of two.
- Stack depth management uses conditional `push`/`update`.
- Minimal console messages (no icons except ✅ and ❌).

### Differences from V3_EN

- Mode 2 (append layer) removed.
- Welcome screen with instructions removed.
- Logic simplified to a single function.
- Console messages reduced.

---

## V3_EN — `releases/v3_en`

English translation of V1_PL. Full version of the tool.

### Features

- Two operation modes:
  - Mode 1 — Overwrite (creates files from scratch, overwrites existing ones).
  - Mode 2 — Append layer (skips existing files and directories).
- Welcome screen with mode descriptions and example structure.
- Emoji icons in console messages (📁, 📝, 🆕, ⏭️, 📂, ✅, ❌, 🧱).
- Two separate functions: `createStructureOverwrite` and `createStructureAppend`.
- Interactive CLI prompts for path, project name, and structure.

### Translation Notes

- All Polish comments, prompts, and console messages translated to English.
- Emojis and output formatting preserved identically from V1_PL.
- No functionality added or removed.
- Variable names, function names, and control flow preserved.
