import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateFrontmatter } from './lib/metadata.mjs';
import { validateEpicRows } from './lib/epic.mjs';
import { validateWorkflowFlow } from './lib/workflow.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ignored = new Set(['node_modules', '.git', '.features-gen', 'reports', 'test-results', 'playwright-report', '.auth', '__pycache__', 'storybook-static', '.storybook-cache']);
function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => ignored.has(e.name) ? [] : e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
}
const files=walk(root);
const errors=[];
const manifest=JSON.parse(fs.readFileSync(path.join(root,'docs/MIGRATION-INVENTORY.json'),'utf8'));
if (manifest.schema !== undefined && manifest.schema !== 1) errors.push('Unsupported migration inventory schema');
if (!Array.isArray(manifest.files) || manifest.files.some(file => typeof file !== 'string')) throw new Error('Inventory files must be a string array');
if (new Set(manifest.files).size !== manifest.files.length) errors.push('Duplicate paths in migration inventory');
for(const relative of manifest.files) {
  const absolute = path.resolve(root,relative);
  if (!absolute.startsWith(root + path.sep) || !fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) errors.push(`Missing or invalid migrated file: ${relative}`);
}
const inventory = new Set(manifest.files);
for (const file of files) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  if (/\.(?:md|mjs|ts|json|yaml|yml|feature|html|py)$/.test(relative) && !inventory.has(relative)) errors.push(`Maintained source missing from inventory: ${relative}`);
}
errors.push(...validateWorkflowFlow(fs.readFileSync(path.join(root, 'README.md'), 'utf8'), fs.readFileSync(path.join(root, '.prompts/tasks/feature-workflow/README.md'), 'utf8')));
const retired = new Set();
for (const entry of manifest.retired || []) {
  if (!entry || typeof entry.path !== 'string' || typeof entry.reason !== 'string' || !entry.reason.trim()) {
    errors.push('Every retired inventory path needs a path and reason'); continue;
  }
  if (retired.has(entry.path) || manifest.files.includes(entry.path)) errors.push(`Conflicting retired inventory path: ${entry.path}`);
  retired.add(entry.path);
  if (entry.replacement) {
    const replacement = path.resolve(root, entry.replacement);
    if (!replacement.startsWith(root + path.sep) || !fs.existsSync(replacement) || !fs.statSync(replacement).isFile()) errors.push(`Missing retired-path replacement: ${entry.replacement}`);
  }
}
for(const file of files.filter(f=>f.endsWith('.md'))) {
  const relative=path.relative(root,file);
  const source=fs.readFileSync(file,'utf8');
  const text=source.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm,'').replace(/<!--[^]*?-->/g,'');
  for(const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const link=match[1].split('#')[0];
    if(!link || /^(?:https?:|mailto:)/.test(link) || /[{}<>\[\]…]/.test(link)) continue;
    const target=path.resolve(path.dirname(file),link);
    if(!target.startsWith(root+path.sep) || !fs.existsSync(target)) errors.push(`${relative}: unresolved local link ${link}`);
  }
  if(/\b(?:TODO_TRANSLATE|TRANSLATE_ME)\b/.test(source)) errors.push(`${relative}: untranslated scaffold marker`);
  if(file.endsWith('SKILL.md') || relative.startsWith('.claude/agents/') && path.basename(file) !== 'README.md') {
    try { validateFrontmatter(source); } catch (error) { errors.push(`${relative}: ${error.message}`); }
  }
  if(/docs[/\\][^/\\]+[/\\]epics[/\\][^/\\]+[/\\]index\.md$/.test(relative)) {
    errors.push(...validateEpicRows(source, root).map(error => `${relative}: ${error}`));
  }
}
if(errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Validated ${files.filter(f=>f.endsWith('.md')).length} Markdown files, local links, skills, epic rows, and ${manifest.files.length} retained source paths.`);
