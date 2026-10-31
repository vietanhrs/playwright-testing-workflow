import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const walk = dir => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : entry.name.endsWith('.md') ? [path.join(dir, entry.name)] : []);
const tableIds = text => [...text.matchAll(/^\|\s*`?([A-Z]+-[A-Z0-9.-]+)`?\s*\|/gm)].map(match => match[1]);

/** Structural checks support the English templates; business correctness still requires review. */
export function validateBa(project, root = ROOT) {
  const errors = [];
  const base = path.join(root, 'docs', project, 'features');
  const brds = walk(path.join(base, 'brd'));
  const specs = walk(path.join(base, 'srs'));
  if (!brds.length) errors.push('No BRD document found under features/brd');
  if (!specs.length) errors.push('No SRS document found under features/srs');
  const objectives = new Set(brds.flatMap(file => tableIds(fs.readFileSync(file, 'utf8')).filter(id => /^BO-\d+$/.test(id))));
  if (!objectives.size) errors.push('BRD needs an objective table with stable BO IDs');
  for (const file of [...brds, ...specs]) {
    const text = fs.readFileSync(file, 'utf8');
    const at = path.relative(root, file);
    for (const key of ['Version', 'Status']) if (!new RegExp(`^- ${key}:\\s*\\S`, 'mi').test(text)) errors.push(`${at}: missing ${key} metadata`);
    if (/\{(?:project|version|source|name|actor)[^}]*\}/i.test(text)) errors.push(`${at}: unresolved template placeholder`);
    for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      const target = match[1].split('#')[0];
      if (!target || /^(https?:|mailto:)/.test(target)) continue;
      const absolute = path.resolve(path.dirname(file), target);
      if (!absolute.startsWith(root + path.sep) || !fs.existsSync(absolute)) errors.push(`${at}: broken source/screen link ${target}`);
    }
    if (!specs.includes(file)) continue;
    const ucs = [...text.matchAll(/^#{2,4}\s+(UC-\d+[a-z]?)\b[^\n]*\n([\s\S]*?)(?=^#{1,3}\s|$(?![\s\S]))/gm)];
    if (!ucs.length) errors.push(`${at}: no use-case definitions`);
    const ucIds = new Set(ucs.map(match => match[1]));
    if (ucIds.size !== ucs.length) errors.push(`${at}: duplicate use-case heading`);
    for (const uc of ucs) {
      for (const field of ['Actor', 'Objective', 'Preconditions', 'Postconditions', 'Source', 'Interface']) if (!new RegExp(`^\\|\\s*${field}\\s*\\|\\s*[^|\\s]`, 'mi').test(uc[2])) errors.push(`${at} ${uc[1]}: missing ${field} row`);
      for (const section of ['Main flow', 'Alternative flows', 'Exception flows', 'Field specifications']) if (!uc[2].includes(`**${section}**`)) errors.push(`${at} ${uc[1]}: missing ${section}`);
      if (!new RegExp(`\\b${uc[1]}-MAIN-S\\d+\\b`).test(uc[2])) errors.push(`${at} ${uc[1]}: main flow needs stable step IDs`);
    }
    const ids = tableIds(text).filter(id => /^(?:UC-\d+-(?:MAIN-S\d+|[AE]\d+|F-[A-Z0-9-]+)|BR-\d+|SM-\d+-T\d+|PF-\d+-S\d+)$/.test(id));
    if (new Set(ids).size !== ids.length) errors.push(`${at}: duplicate condition ID`);
    for (const id of new Set(text.match(/\bBO-\d+\b/g) || [])) if (!objectives.has(id)) errors.push(`${at}: undefined objective ${id}`);
    for (const id of new Set(text.match(/\bUC-\d+[a-z]?\b/g) || [])) if (!ucIds.has(id)) errors.push(`${at}: undefined use case ${id}`);
    for (const row of text.split('\n').filter(line => /^\|\s*UC-\d+-F-/.test(line))) if (row.split('|').slice(1, -1).length !== 7 || row.split('|').slice(1, -1).some(cell => !cell.trim())) errors.push(`${at}: field specification requires seven nonempty columns`);
  }
  return errors;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const project = args[0] === '--project' ? args[1] : undefined;
  if (!project || !/^[a-z0-9][a-z0-9-]*$/.test(project)) throw new Error('Usage: validate-ba.mjs --project <project>');
  const errors = validateBa(project);
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else console.log(`BA structure validated for ${project}; approval and business correctness require review.`);
}
