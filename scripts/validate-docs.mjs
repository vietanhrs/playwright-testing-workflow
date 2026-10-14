import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ignored = new Set(['node_modules', '.git', '.features-gen', 'reports']);
function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => ignored.has(e.name) ? [] : e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
}
const files=walk(root);
const errors=[];
const manifest=JSON.parse(fs.readFileSync(path.join(root,'docs/MIGRATION-INVENTORY.json'),'utf8'));
for(const relative of manifest.files) if(!fs.existsSync(path.join(root,relative))) errors.push(`Missing migrated file: ${relative}`);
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
  if(file.endsWith('SKILL.md') && !/^---\nname: [a-z0-9-]+\ndescription: .+\n---/m.test(source)) errors.push(`${relative}: invalid skill frontmatter`);
  if(/docs[/\\][^/\\]+[/\\]epics[/\\][^/\\]+[/\\]index\.md$/.test(relative)) {
    const seen=new Set();
    for(const line of source.split('\n').filter(l=>l.startsWith('| docs/'))) {
      const [artifact,gate,owner,status,date]=line.split('|').slice(1,-1).map(c=>c.trim().replaceAll('`',''));
      if(seen.has(artifact)) errors.push(`${relative}: duplicate artifact ${artifact}`);
      seen.add(artifact);
      if(!['todo','draft','approved','superseded'].includes(status)) errors.push(`${relative}: invalid status ${status}`);
      const approved=['approved','superseded'].includes(status);
      if(approved !== /^\d{4}-\d{2}-\d{2}$/.test(date)) errors.push(`${relative}: invalid approval date for ${artifact}`);
      if(approved && !fs.existsSync(path.join(root,artifact))) errors.push(`${relative}: approved artifact missing ${artifact}`);
    }
  }
}
if(errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Validated ${files.filter(f=>f.endsWith('.md')).length} Markdown files, local links, skills, epic rows, and ${manifest.files.length} retained source paths.`);
