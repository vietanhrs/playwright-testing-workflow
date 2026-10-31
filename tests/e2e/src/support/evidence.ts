import fs from 'node:fs';
import path from 'node:path';
/** Playwright attachments may contain a buffer instead of a file path. Persist both forms. */
export function persistAttachment(attachment: { name: string; path?: string; body?: Buffer; contentType?: string }, directory: string, sequence: number) {
  if (attachment.path) return { name: attachment.name, path: attachment.path };
  if (!attachment.body) return { name: attachment.name };
  const extension = attachment.contentType === 'image/png' ? '.png' : attachment.contentType === 'image/jpeg' ? '.jpg' : attachment.contentType === 'application/json' ? '.json' : attachment.contentType?.startsWith('text/') ? '.txt' : '.bin';
  fs.mkdirSync(directory, { recursive: true });
  const target = path.join(directory, `${sequence}${extension}`);
  fs.writeFileSync(target, attachment.body);
  return { name: attachment.name, path: target };
}
