# Flast — FHX (VS Code extension)

Adds support for `.fhx` files (Jinga with JSX) to Visual Studio Code.

- Registers the `fhx` language for `.fhx` files.
- Provides syntax highlighting from `syntaxes/fhx.tmLanguage.json`:
  - the full Jinga grammar (keywords, types, strings, f-strings with interpolation, numbers, decorators, comments, calls, properties);
  - embedded JSX elements (tag names, attributes, attribute values, `{expression}` children), rendered with HTML-style scopes.
- `src/extension.js` starts `jinga tools/flast-lsp.pr` (the language server shipped in the repository) when a workspace is opened.

## Install (development)

```bash
cd integration/vscode
code --install-extension .    # or package with vsce
```

The `jinga` binary must be on `PATH`.
