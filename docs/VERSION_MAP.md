# Version Map

## Version Relationships

| Source Version | Translated Version | Direction | Relationship |
|---|---|---|---|
| V1_PL | V3_EN (`releases/v3_en`) | PL → EN | Faithful 1:1 translation |
| V2_PL | V4_EN (`releases/v4_en`) | PL → EN | Faithful 1:1 translation |

## Details

### V1_PL → V3_EN

- **V1_PL**: Full version (Polish). Two operation modes, welcome screen, full emoji icons.
- **V3_EN**: English equivalent of V1_PL. Comments, console messages, welcome screen, and CLI prompts translated. Logic, structure, and icons preserved identically.

### V2_PL → V4_EN

- **V2_PL**: Simplified version (Polish). Single operation mode, minimal messages.
- **V4_EN**: English equivalent of V2_PL. Comments, console messages, and CLI prompts translated. Logic, structure, and icons preserved identically.

## Translation Rules Applied

- No new functionality was introduced in V3_EN or V4_EN.
- No refactoring was performed beyond what was required for language translation.
- Logical structure preserved 1:1.
- Translated elements: comments, string literals (messages, prompts), README documentation.
- Preserved elements: variable names, function names, control flow, module imports, file detection logic, emoji icons.

## Repository Mapping

| Polish Repository | English Repository |
|---|---|
| [StrukturaProjektu](https://github.com/DariuszJustynski/StrukturaProjektu) | [ProjectStructure](https://github.com/DariuszJustynski/ProjectStructure) |
