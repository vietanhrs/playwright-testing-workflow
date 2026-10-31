/** Playwright grep scans titles and tags together; never exclude a longer token by prefix. */
export function tagPattern(tags: string[]): RegExp | undefined {
  return tags.length ? new RegExp(tags.map(tag => `${tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w.-])`).join('|')) : undefined;
}
