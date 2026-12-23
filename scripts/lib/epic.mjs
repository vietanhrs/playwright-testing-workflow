import fs from 'node:fs';
import path from 'node:path';
export function validateEpicRows(source, root) {
  const errors = [], seen = new Set();
  const rows = source.split(/\r?\n/).filter(line => /^\|\s*`?(?:docs|tests)\//.test(line));
  if (!rows.length) errors.push('No artifact rows found');
  for (const line of rows) {
    const cells = line.split('|').slice(1, -1).map(cell => cell.trim().replaceAll('`', ''));
    const [artifact, gate, owner, status, date] = cells;
    if (cells.length !== 5 || !gate || !owner) errors.push(`Incomplete artifact row: ${artifact}`);
    if (seen.has(artifact)) errors.push(`Duplicate artifact: ${artifact}`);
    seen.add(artifact);
    if (!['todo', 'draft', 'approved', 'superseded'].includes(status)) errors.push(`Invalid status: ${status}`);
    const approved = ['approved', 'superseded'].includes(status);
    const timestamp = Date.parse(date || '');
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date || '') && Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === date;
    if (approved ? !validDate : Boolean(date)) errors.push(`Invalid approval date for ${artifact}`);
    const target = path.resolve(root, artifact);
    if (!target.startsWith(root + path.sep) || /[?#*\[\]]/.test(artifact)) errors.push(`Invalid artifact path: ${artifact}`);
    if (approved && (!fs.existsSync(target) || !fs.statSync(target).isFile())) errors.push(`Approved artifact missing: ${artifact}`);
  }
  return errors;
}
