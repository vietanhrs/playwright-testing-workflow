import { conditionInventory, relative, srsRefs, validateRecord, type Record } from './features.js';
export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]!));
export function buildCoverage(all: Record[], project: string, root?: string) {
  const selected = all.filter(item => item.project === project);
  if (!selected.length) throw new Error(`No scenarios for project ${project}`);
  selected.forEach(item => validateRecord(item, root));
  const inventory = conditionInventory(project, root);
  if (!inventory.size) throw new Error(`No explicit SRS conditions for project ${project}`);
  const rows = [...inventory].sort(([a], [b]) => a.localeCompare(b)).map(([id, source]) => {
    const linked = selected.filter(item => srsRefs(item).includes(id));
    const active = linked.filter(item => !item.tags.includes('@out-of-scope'));
    return { id, description: source.description, source: relative(source.file, root),
      tests: [...new Set(active.flatMap(item => item.ids))],
      excluded: [...new Set(linked.filter(item => item.tags.includes('@out-of-scope')).flatMap(item => item.ids))],
      status: active.length ? 'EXPLICIT' : 'GAP' };
  });
  const covered = rows.filter(row => row.status === 'EXPLICIT').length;
  return { project, total: rows.length, covered, gaps: rows.length - covered, rows };
}
