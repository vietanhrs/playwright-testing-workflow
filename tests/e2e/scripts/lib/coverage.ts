import path from 'node:path';
import { CucumberExpression, ParameterTypeRegistry } from '@cucumber/cucumber-expressions';
import { ROOT, relative, validateRecord, type Record } from './features.js';
import { parseSteps } from './steps.js';
export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]!));

export function buildCoverage(all: Record[], project: string, root = ROOT) {
  const selected = all.filter(item => item.project === project);
  if (!selected.length) throw new Error(`No scenarios for project ${project}`);
  selected.forEach(item => validateRecord(item, root));
  const definitions = parseSteps(path.join(root, 'tests/e2e')).map(step => ({ ...step,
    expression: new CucumberExpression(step.pattern, new ParameterTypeRegistry()) }));
  const rows = selected.flatMap(item => {
    const examples = item.scenario.examples.flatMap(example => example.tableBody.map(row => Object.fromEntries(
      example.tableHeader!.cells.map((cell, index) => [cell.value, row.cells[index].value]))));
    return item.ids.map((id, index) => {
      const values = examples[index] || {};
      const expand = (text: string) => text.replace(/<([^>]+)>/g, (whole, key) => values[key] ?? whole);
      const steps = [...item.backgroundSteps, ...item.scenario.steps].map(step => {
        const text = expand(step.text);
        const matches = definitions.filter(definition => definition.expression.match(text) !== null);
        return { text, keyword: step.keyword, implementations: matches.map(match => `${match.file}:${match.line}`),
          status: matches.length === 1 ? 'BOUND' : matches.length ? 'AMBIGUOUS' : 'MISSING' };
      });
      const excluded = item.tags.includes('@out-of-scope');
      return { id, description: expand(item.scenario.name), source: `${relative(item.file, root)}:${item.scenario.location.line}`,
        steps, tests: [id], excluded: excluded ? [id] : [],
        status: excluded ? 'EXCLUDED' : steps.every(step => step.status === 'BOUND') ? 'BOUND' : 'GAP' };
    });
  });
  const covered = rows.filter(row => row.status === 'BOUND').length;
  return { project, total: rows.length, covered, gaps: rows.filter(row => row.status === 'GAP').length,
    excluded: rows.filter(row => row.status === 'EXCLUDED').length, rows };
}
