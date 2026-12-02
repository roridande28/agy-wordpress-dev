#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PLUGIN_NAME = 'wordpress-client-dev';
const sourceDir = resolve(__dirname, '..', PLUGIN_NAME);

const args = new Set(process.argv.slice(2));

if (args.has('--help') || args.has('-h')) {
  console.log(`
agy-wordpress-dev — WordPress Client Development Plugin for Google Antigravity

Usage:
  npx github:roridande28/agy-wordpress-dev [options]
  npx agy-wordpress-dev [options]

Options:
  -g, --global      Install globally to ~/.gemini/config/plugins/${PLUGIN_NAME} (default)
  -w, --workspace   Install into current project at ./.agents/plugins/${PLUGIN_NAME}
  -u, --uninstall   Remove the installed plugin from the selected scope
  -h, --help        Show this help message
`);
  process.exit(0);
}

const isWorkspace = args.has('--workspace') || args.has('-w');
const isUninstall = args.has('--uninstall') || args.has('-u');

const targetBase = isWorkspace
  ? join(process.cwd(), '.agents', 'plugins')
  : join(homedir(), '.gemini', 'config', 'plugins');

const targetDir = join(targetBase, PLUGIN_NAME);
const scopeLabel = isWorkspace
  ? 'Workspace (./.agents/plugins)'
  : 'Global (~/.gemini/config/plugins)';

if (isUninstall) {
  if (existsSync(targetDir)) {
    rmSync(targetDir, { recursive: true, force: true });
    console.log(`\x1b[32m✔ Removed ${PLUGIN_NAME}\x1b[0m from ${targetDir}`);
  } else {
    console.log(`ℹ ${PLUGIN_NAME} was not found at ${targetDir}`);
  }
  process.exit(0);
}

if (!existsSync(sourceDir)) {
  console.error(`\x1b[31m✖ Error: Plugin bundle not found at ${sourceDir}\x1b[0m`);
  process.exit(1);
}

mkdirSync(targetBase, { recursive: true });
cpSync(sourceDir, targetDir, { recursive: true, force: true });

console.log(`
\x1b[32m✔ Installed ${PLUGIN_NAME} successfully!\x1b[0m
  Scope : ${scopeLabel}
  Path  : ${targetDir}

Included in bundle:
  • Skill     : wordpress-dev (Grill-Me discovery + 4-phase orchestration)
  • Subagents : wp-architect, wp-coder, wp-tester
  • Rules     : Automatic WordPress project routing & upgrade-safe guardrails

Start a new prompt in Google Antigravity on any WordPress feature to use it!
`);
