import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Parser, AstBuilder, GherkinClassicTokenMatcher } from '@cucumber/gherkin';
import { IdGenerator, type Scenario, type FeatureChild } from '@cucumber/messages';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
export const TEST_ROOT = path.join(ROOT, 'tests/e2e');
export function walk(dir: string, suffix = '.feature'): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(path.join(dir, e.name), suffix) : e.name.endsWith(suffix) ? [path.join(dir, e.name)] : []);
}
export type Record = { file: string; project: string; scenario: Scenario; tags: string[]; comments: string[]; source: string; charter: string; ids: string[] };
export function parseFeature(file: string): Record[] {
  const source = fs.readFileSync(file, 'utf8');
  const lines = source.split(/\r?\n/);
  const doc = new Parser(new AstBuilder(IdGenerator.incrementing()), new GherkinClassicTokenMatcher()).parse(source);
  if (!doc.feature) throw new Error(`${file}: missing Feature`);
  const out: Record[] = [];
  function add(scenario: Scenario, inherited: string[]) {
    const tags = [...inherited, ...scenario.tags.map(t => t.name)];
    const comments: string[] = [];
    for (let i = scenario.location.line - 2; i >= 0; i--) {
      const line = lines[i].trim();
      if (line.startsWith('#')) comments.unshift(line);
      else if (line && !line.startsWith('@')) break;
    }
    const tagIds = tags.filter(t => t.startsWith('@TC-')).map(t => t.slice(1));
    const ids = scenario.examples.length ? scenario.examples.flatMap(ex => {
      const column = ex.tableHeader?.cells.findIndex(c => c.value === 'tcid') ?? -1;
      if (column < 0 || !ex.tableBody.length) throw new Error(`${file}:${scenario.location.line}: outline needs nonempty tcid Examples`);
      if (!scenario.name.includes('<tcid>')) throw new Error(`${file}: outline title must include <tcid>`);
      return ex.tableBody.map(row => row.cells[column].value);
    }) : tagIds;
    if (tagIds.length !== 1 || !/^TC-[A-Z0-9]+-\d{3}$/.test(tagIds[0])) throw new Error(`${file}:${scenario.location.line}: exactly one valid TC tag required`);
    if (scenario.examples.length && ids.some(id => !new RegExp(`^${tagIds[0]}[a-z]$`).test(id))) throw new Error(`${file}: outline row ID must extend its TC tag with one letter`);
    const charter = lines.find(l => l.startsWith('# charter:'))?.slice(10).trim() || '';
    out.push({file, project:path.relative(path.join(TEST_ROOT,'features'),file).split(path.sep)[0], scenario, tags, comments, source, charter, ids});
  }
  const base = doc.feature.tags.map(t=>t.name);
  for (const child of doc.feature.children) {
    if (child.scenario) add(child.scenario, base);
    if (child.rule) for (const item of child.rule.children) if (item.scenario) add(item.scenario,[...base,...child.rule.tags.map(t=>t.name)]);
  }
  return out;
}
export function records(): Record[] {
  const all = walk(path.join(TEST_ROOT,'features')).flatMap(parseFeature);
  if (!all.length) throw new Error('No scenarios found');
  const seen = new Set<string>();
  for (const r of all) for (const id of r.ids) {
    if (seen.has(id)) throw new Error(`Duplicate TC ID: ${id}`);
    seen.add(id);
  }
  return all;
}
export function repoFile(ref: string): {file:string; anchor:string} {
  const [relative,anchor=''] = ref.split('#');
  const file = path.resolve(ROOT, relative);
  if (!file.startsWith(ROOT+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) throw new Error(`Unresolved repository file: ${ref}`);
  const text = fs.readFileSync(file,'utf8');
  if (anchor) {
    const headings = [...text.matchAll(/^#{1,6}\s+(.+)$/gm)].map(m=>m[1].toLowerCase().replace(/[^\w\s-]/g,'').replace(/\s+/g,'-'));
    if (!headings.includes(anchor.toLowerCase())) throw new Error(`Unresolved anchor: ${ref}`);
  }
  return {file,anchor};
}
export type TraceRow = {requirement:string; id:string; screens:string; feature:string};
export function traceRows(r: Record): TraceRow[] {
  const traces = r.comments.filter(c=>c.startsWith('# trace:'));
  if (!traces.length) throw new Error(`${r.file}: missing # trace:`);
  return traces.flatMap(line=>{
    const m = /^# trace: req=(srs|brd|bp|bs):([a-z0-9][a-z0-9.-]*)#([A-Za-z0-9][A-Za-z0-9.-]*) screen=(\S+)$/.exec(line);
    if (!m) throw new Error(`${r.file}: malformed trace: ${line}`);
    const [,kind,slug,req,screens] = m;
    const files = ['bp','bs'].includes(kind)
      ? [path.join(ROOT,'docs',r.project,'features',kind,slug+'.md')].filter(fs.existsSync)
      : walk(path.join(ROOT,'docs',r.project,'epics',slug),'.md').filter(p=>path.basename(p)===kind.toUpperCase()+'.md');
    if (files.length !== 1) throw new Error(`${line}: expected one requirement document, found ${files.length}`);
    const escaped = req.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const text = fs.readFileSync(files[0],'utf8');
    if (!new RegExp(`^#{1,6}\\s+${escaped}(?:[\\s:—-]|$)`,'m').test(text)) throw new Error(`${line}: requirement heading not found`);
    if (screens === 'none') {
      if (r.tags.includes('@ui')) throw new Error('UI scenario requires a screen reference');
    } else for (const screen of screens.split(',')) repoFile(screen);
    return r.ids.map(id=>({requirement:`${kind}:${slug}#${req}`,id,screens,feature:path.relative(ROOT,r.file).split(path.sep).join('/')}));
  });
}
export function validateRecord(r: Record) {
  if (r.tags.filter(t=>t==='@ui'||t==='@fn').length !== 1) throw new Error(`${r.file}: exactly one @ui or @fn required`);
  if (!r.charter) throw new Error(`${r.file}: missing charter`);
  repoFile(r.charter);
  const oracle = r.comments.find(c=>c.startsWith('# oracle:'));
  const match = oracle && /^# oracle: (\S+) \("(.+)"\)$/.exec(oracle);
  if (!match) throw new Error(`${r.file}: oracle needs repository path#anchor and exact quote`);
  const {file} = repoFile(match[1]);
  if (!fs.readFileSync(file,'utf8').includes(match[2])) throw new Error(`${r.file}: oracle quote not found in source`);
  if (!r.comments.some(c=>c.startsWith('# ac:'))) throw new Error(`${r.file}: missing acceptance criterion reference`);
  const known = r.tags.includes('@known-fail');
  if (known !== r.scenario.name.startsWith('🔴') || (known && !r.comments.some(c=>c.startsWith('# known-fail:')))) throw new Error(`${r.file}: inconsistent known-fail marker`);
  for (const step of r.scenario.steps) if (/data-testid|getByRole\(|\.locator\(|xpath=|page\./.test(step.text)) throw new Error(`${r.file}: selector leaked into Gherkin`);
  traceRows(r);
}
