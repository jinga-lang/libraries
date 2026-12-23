// Flast — FHX extension entry point.
// Starts `tools/flast-lsp.pr` (Jinga) as the language server for .fhx files.
'use strict';

const vscode = require('vscode');
const cp = require('child_process');
const path = require('path');

function findRoot(startDir) {
  let dir = startDir;
  for (let i = 0; i < 64 && dir && dir !== path.dirname(dir); i++) {
    try {
      const fs = require('fs');
      if (fs.existsSync(path.join(dir, 'tools', 'flast-lsp.pr')) || fs.existsSync(path.join(dir, 'main.pr'))) {
        return dir;
      }
    } catch (e) {}
    dir = path.dirname(dir);
  }
  return startDir;
}

function startServer() {
  const folders = vscode.workspace.workspaceFolders;
  if (!folders || folders.length === 0) return null;
  const cwd = findRoot(folders[0].uri.fsPath);
  const server = path.join(cwd, 'tools', 'flast-lsp.pr');
  const proc = cp.spawn('jinga', [server], { cwd, stdio: ['pipe', 'pipe', 'pipe'] });
  proc.stderr.on('data', (d) => { console.log('[flast-lsp]', d.toString()); });
  return proc;
}

function activate(context) {
  const proc = startServer();
  if (!proc) return;
  context.subscriptions.push({ dispose: () => { try { proc.kill(); } catch (e) {} } });
}

function deactivate() {}

module.exports = { activate, deactivate };
