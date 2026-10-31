import { parseDocument } from 'yaml';
export function validateFrontmatter(source) {
  const block = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  if (!block) throw new Error('Missing YAML frontmatter');
  const yaml = parseDocument(block[1], { uniqueKeys: true });
  if (yaml.errors.length) throw new Error(`Invalid YAML: ${yaml.errors.map(error => error.message).join('; ')}`);
  const data = yaml.toJSON();
  if (!data || typeof data.name !== 'string' || !/^[a-z0-9-]+$/.test(data.name) || typeof data.description !== 'string' || !data.description.trim()) throw new Error('Frontmatter requires a slug name and nonempty description');
  return data;
}
