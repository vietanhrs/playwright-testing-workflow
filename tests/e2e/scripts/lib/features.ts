import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Parser, AstBuilder, GherkinClassicTokenMatcher } from '@cucumber/gherkin';
import { IdGenerator, type Scenario, type Step } from '@cucumber/messages';
import { parseDocument } from 'yaml';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
export const TEST_ROOT = path.join(ROOT, 'tests/e2e');
export const TC_ID = /^TC-[A-Z0-9]+-\d{3,}[a-z]?$/;
export const CONDITION_ID = /^(?:UC-\d+[a-z]?-(?:MAIN(?:-S\d+)?|[AE]\d+|F-[A-Z0-9-]+)|BR-\d+[a-z]?|NFR-\d+|SM-\d+-T\d+|PF-\d+-S\d+|SCR-[A-Za-z0-9-]+)$/;
export const slug = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '-');
export const relative = (file: string, root = ROOT) => path.relative(root, file).split(path.sep).join('/');
export function walk(dir: string, suffix = '.feature'): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(e =>
    e.isDirectory() ? walk(path.join(dir, e.name), suffix) : e.name.endsWith(suffix) ? [path.join(dir, e.name)] : []);
}
export type Record = { file: string; project: string; scenario: Scenario; tags: string[]; comments: string[]; source: string; charter: string; ids: string[]; backgroundSteps: Step[]; scope: string };
export function parseFeature(file: string, root = ROOT): Record[] {
  const source = fs.readFileSync(file, 'utf8');
  const lines = source.split(/\r?\n/);
  const doc = new Parser(new AstBuilder(IdGenerator.incrementing()), new GherkinClassicTokenMatcher()).parse(source);
  if (!doc.feature) throw new Error(`${file}: missing Feature`);
  const out: Record[] = [];
  function add(scenario: Scenario, inherited: string[], backgroundSteps: Step[]) {
    const tags = [...inherited, ...scenario.tags.map(t => t.name)];
    const comments: string[] = [];
    for (let i = scenario.location.line - 2; i >= 0; i--) {
      const line = lines[i].trim();
      if (line.startsWith('#')) comments.unshift(line);
      else if (line && !line.startsWith('@')) break;
    }
    const tagIds = tags.filter(t => t.startsWith('@TC-')).map(t => t.slice(1));
    if (tagIds.length !== 1 || !/^TC-[A-Z0-9]+-\d{3,}$/.test(tagIds[0])) throw new Error(`${file}:${scenario.location.line}: exactly one valid TC tag required`);
    const ids = scenario.examples.length ? scenario.examples.flatMap(ex => {
      const column = ex.tableHeader?.cells.findIndex(c => c.value === 'tcid') ?? -1;
      if (column < 0 || !ex.tableBody.length) throw new Error(`${file}:${scenario.location.line}: outline needs nonempty tcid Examples`);
      if (!scenario.name.includes('<tcid>')) throw new Error(`${file}: outline title must include <tcid>`);
      return ex.tableBody.map(row => row.cells[column].value);
    }) : tagIds;
    if (scenario.examples.length && ids.some(id => !new RegExp(`^${tagIds[0]}[a-z]$`).test(id))) throw new Error(`${file}: outline row ID must extend its TC tag with one letter`);
    const charter = lines.find(l => /^#\s*charter:/.test(l))?.replace(/^#\s*charter:\s*/, '').trim() || '';
    const scope = lines.find(l => /^#\s*scope:/.test(l))?.replace(/^#\s*scope:\s*/, '').trim() || charter.split('#')[1] || path.basename(file).replace(/(?:\.test)?\.feature$/, '');
    out.push({ file, backgroundSteps, scope, project: relative(file, path.join(root, 'tests/e2e/features')).split('/')[0], scenario, tags, comments, source, charter, ids });
  }
  const base = doc.feature.tags.map(t => t.name);
  const background = doc.feature.children.flatMap(child => child.background?.steps || []);
  for (const child of doc.feature.children) {
    if (child.scenario) add(child.scenario, base, background);
    if (child.rule) for (const item of child.rule.children) if (item.scenario) add(item.scenario, [...base, ...child.rule.tags.map(t => t.name)], [...background, ...child.rule.children.flatMap(c => c.background?.steps || [])]);
  }
  return out;
}
export function records(root = ROOT): Record[] {
  const all = walk(path.join(root, 'tests/e2e/features')).flatMap(file => parseFeature(file, root));
  if (!all.length) throw new Error('No scenarios found');
  const seen = new Set<string>();
  const tags = new Set<string>();
  for (const r of all) {
    const tag = r.tags.find(value => value.startsWith('@TC-'))!;
    if (tags.has(tag)) throw new Error(`Duplicate TC tag: ${tag}`);
    tags.add(tag);
    for (const id of r.ids) {
      if (seen.has(id)) throw new Error(`Duplicate TC ID: ${id}`);
      seen.add(id);
    }
  }
  return all;
}
export function sectionText(text: string, anchor: string): string {
  if (!anchor) return text;
  const lines = text.split(/\r?\n/);
  let start = -1, level = 7;
  for (let i = 0; i < lines.length; i++) {
    const heading = /^(#{1,6})\s+(.+)$/.exec(lines[i]);
    const explicit = [...lines[i].matchAll(/<a\s+(?:id|name)=["']([^"']+)["'][^>]*>/gi)].some(m => m[1] === anchor);
    if (explicit || heading && slug(heading[2]) === anchor) { start = i; level = heading?.[1].length || 7; break; }
  }
  if (start < 0) throw new Error(`Unresolved anchor: #${anchor}`);
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const heading = /^(#{1,6})\s+/.exec(lines[i]);
    if (level === 7 && heading) { level = heading[1].length; continue; }
    if (heading && heading[1].length <= level) { end = i; break; }
  }
  return lines.slice(start, end).join('\n');
}
export function repoFile(ref: string, root = ROOT): { file: string; anchor: string; section: string } {
  const [reference, anchor = ''] = ref.split('#');
  const file = path.resolve(root, reference);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) throw new Error(`Unresolved repository file: ${ref}`);
  return { file, anchor, section: sectionText(fs.readFileSync(file, 'utf8'), anchor) };
}
export function resolveDocument(project: string, kind: string, name: string, root = ROOT): string {
  const base = path.join(root, 'docs', project);
  const direct = walk(path.join(base, 'features', kind), '.md').filter(file => path.basename(file, '.md').toLowerCase() === name.toLowerCase());
  const epic = ['srs', 'brd'].includes(kind) ? walk(path.join(base, 'epics', name), '.md').filter(file => path.basename(file).toLowerCase() === `${kind}.md`) : [];
  const files = [...new Set([...direct, ...epic])];
  if (files.length !== 1) throw new Error(`${kind}:${name}: expected one requirement document, found ${files.length}`);
  return files[0];
}
export function definedIds(text: string): Set<string> {
  const ids = new Set<string>();
  for (const line of text.split(/\r?\n/)) {
    const heading = /^#{1,6}\s+(?:\d+(?:\.\d+)*[.)]?\s+)?([A-Z][A-Za-z0-9.-]+)(?:\s|$)/.exec(line);
    const cell = /^\|\s*`?([A-Z][A-Za-z0-9.-]+)`?\s*\|/.exec(line);
    if (heading) ids.add(heading[1]);
    if (cell) ids.add(cell[1]);
    for (const match of line.matchAll(/<a\s+(?:id|name)=["']([^"']+)["'][^>]*>/gi)) ids.add(match[1]);
  }
  return ids;
}
export function srsDocuments(project: string, root = ROOT): string[] {
  const layered = walk(path.join(root, 'docs', project, 'features/srs'), '.md');
  return layered.length ? layered : walk(path.join(root, 'docs', project, 'epics'), '.md').filter(file => path.basename(file).toLowerCase() === 'srs.md');
}
export function conditionInventory(project: string, root = ROOT) {
  const result = new Map<string, { file: string; description: string }>();
  for (const file of srsDocuments(project, root)) {
    const text = fs.readFileSync(file, 'utf8');
    for (const id of definedIds(text)) if (CONDITION_ID.test(id)) {
      if (result.has(id) && result.get(id)!.file !== file) throw new Error(`Ambiguous SRS condition: ${id}`);
      const line = text.split(/\r?\n/).find(l => l.includes(id) && !l.includes('<a ')) || id;
      result.set(id, { file, description: line.replace(/^#+\s*|`|\|/g, ' ').trim() });
    }
  }
  return result;
}
export const commentValue = (r: Record, key: string) => r.comments.find(c => c.startsWith(`# ${key}:`))?.slice(key.length + 3).trim() || '';
export function srsRefs(r: Record): string[] {
  return r.comments.filter(c => c.startsWith('# srs_ref:')).flatMap(c => c.slice(10).trim().split(/[\s,]+/).filter(Boolean));
}
export type TraceRow = { requirement: string; id: string; screens: string; feature: string };
export function traceRows(r: Record, root = ROOT): TraceRow[] {
  const traces = r.comments.filter(c => c.startsWith('# trace:'));
  if (!traces.length) return [];
  return traces.flatMap(line => {
    const m = /^# trace: req=(srs|brd|bp|bs):([a-z0-9][a-z0-9.-]*)#([A-Za-z0-9][A-Za-z0-9.-]*) screen=(\S+)$/.exec(line);
    if (!m) throw new Error(`${r.file}: malformed trace: ${line}`);
    const [, kind, name, req, screens] = m;
    const file = resolveDocument(r.project, kind, name, root);
    const text = fs.readFileSync(file, 'utf8');
    const escaped = req.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (!definedIds(text).has(req) && !new RegExp(`^#{1,6}\\s+${escaped}(?:[\\s:—-]|$)`, 'm').test(text)) throw new Error(`${line}: requirement definition not found`);
    if (screens === 'none') { if (r.tags.includes('@ui')) throw new Error('UI scenario requires a screen reference'); }
    else for (const screen of screens.split(',')) repoFile(screen, root);
    return r.ids.map(id => ({ requirement: `${kind}:${name}#${req}`, id, screens, feature: relative(r.file, root) }));
  });
}
export function featureRecords(all: Record[], project: string, feature: string): Record[] {
  const references = [`docs/${project}/quality/spec-review/charter.md#${feature}`, `docs/${project}/quality/spec-review/${feature}/charter.md`, `docs/${project}/spec-review/${feature}/charter.md`];
  const selected = all.filter(r => r.project === project && (r.scope === feature || references.includes(r.charter)));
  if (!selected.length) throw new Error(`No scenarios reference the ${project}/${feature} charter`);
  return selected;
}
export function validateApiContract(r: Record, root = ROOT) {
  const reference = commentValue(r, 'api_contract');
  if (!reference && !r.tags.some(tag => tag === '@live-api' || tag === '@mocked')) return;
  const manual = /^(\S+) adapter=manual review=(\S+#\S+)$/.exec(reference);
  if (manual) {
    repoFile(manual[1], root);
    repoFile(manual[2], root);
    return; // Non-OpenAPI interfaces require a recorded human contract review.
  }
  const match = /^(\S+) operations?=([A-Za-z0-9_,.-]+)(?: response=(\d{3}|default))?$/.exec(reference);
  if (!match) throw new Error(`${r.file}: API boundary requires # api_contract: <path> operation[s]=<IDs> [response=<status>], or adapter=manual review=<path#anchor>`);
  const yaml = parseDocument(fs.readFileSync(repoFile(match[1], root).file, 'utf8'), { uniqueKeys: true });
  if (yaml.errors.length) throw new Error(`${r.file}: invalid API contract YAML`);
  const contract = yaml.toJSON() as { openapi?: string; paths?: { [key: string]: { [key: string]: { operationId?: string; responses?: { [key: string]: unknown } } } } };
  if (!contract?.openapi || !contract.paths) throw new Error(`${r.file}: expected an OpenAPI contract`);
  const operations = new Map<string, { responses?: { [key: string]: unknown } }>();
  for (const item of Object.values(contract.paths)) for (const [method, operation] of Object.entries(item)) {
    if (!['get', 'post', 'put', 'patch', 'delete', 'head', 'options', 'trace'].includes(method) || !operation?.operationId) continue;
    if (operations.has(operation.operationId)) throw new Error(`Duplicate contract operationId: ${operation.operationId}`);
    operations.set(operation.operationId, operation);
  }
  for (const id of match[2].split(',')) {
    const operation = operations.get(id);
    if (!operation) throw new Error(`${r.file}: undefined API operation ${id}`);
    if (match[3] && !operation.responses?.[match[3]]) throw new Error(`${r.file}: undefined API response ${id}/${match[3]}`);
  }
  if (r.tags.includes('@mocked') && !match[3]) throw new Error(`${r.file}: mocked API boundary needs an explicit contract response status`);
}
export function validateRecord(r: Record, root = ROOT) {
  if (r.tags.filter(t => t === '@ui' || t === '@fn').length !== 1) throw new Error(`${r.file}: exactly one @ui or @fn required`);
  if (r.charter) repoFile(r.charter, root);
  if (!/^[a-z0-9][a-z0-9.-]*$/.test(r.scope)) throw new Error(`${r.file}: scope must be a lowercase slug`);
  const steps = [...r.backgroundSteps, ...r.scenario.steps];
  if (!steps.some(s => s.keywordType === 'Outcome')) throw new Error(`${r.file}: scenario needs an observable Then outcome`);
  if (r.tags.includes('@mocked') && (!r.tags.includes('@isolated') || r.tags.includes('@live-api'))) throw new Error(`${r.file}: mocked API cases require @isolated and cannot claim @live-api`);
  validateApiContract(r, root);
  const oracle = r.comments.find(c => c.startsWith('# oracle:'));
  const match = oracle && /^# oracle: (\S+#\S+) \("(.+)"\)$/.exec(oracle);
  if (oracle) {
    if (!match) throw new Error(`${r.file}: oracle needs repository path#anchor and exact quote`);
    const [reference, anchor] = match[1].split('#');
    if (reference.endsWith('.feature')) {
      const file = repoFile(reference, root).file;
      const source = parseFeature(file, root).find(item => item.ids.includes(anchor) || item.tags.includes('@' + anchor));
      if (!source || !source.scenario.steps.some(step => step.keywordType === 'Outcome' && (step.keyword + step.text).includes(match[2]))) throw new Error(`${r.file}: oracle quote not found in cited scenario outcome`);
    } else if (!repoFile(match[1], root).section.includes(match[2])) throw new Error(`${r.file}: oracle quote not found in cited section`);
  }
  // Existing upstream trace metadata remains optional, but cannot point to invented sources.
  const refs = srsRefs(r);
  if (refs.length) {
    const inventory = conditionInventory(r.project, root);
    for (const ref of refs) if (!inventory.has(ref)) throw new Error(`${r.file}: undefined SRS condition ${ref}`);
  }
  const known = r.tags.includes('@known-fail');
  if (known !== r.scenario.name.startsWith('🔴') || known && !commentValue(r, 'known-fail')) throw new Error(`${r.file}: inconsistent known-fail marker`);
  if (r.tags.includes('@out-of-scope') && !commentValue(r, 'scope-decision')) throw new Error(`${r.file}: out-of-scope requires an approved scope-decision reference`);
  for (const step of r.scenario.steps) if (/data-testid|getByRole\(|\.locator\(|xpath=|page\./.test(step.text)) throw new Error(`${r.file}: selector leaked into Gherkin`);
  traceRows(r, root);
}
