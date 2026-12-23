import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
/** Persist both file and buffered attachments into an immutable round directory. */
export function persistAttachment(attachment: { name: string; path?: string; body?: Buffer; contentType?: string }, directory: string, sequence: number) {
  if (!attachment.path && !attachment.body) return { name: attachment.name };
  const extension = attachment.path ? path.extname(attachment.path) : attachment.contentType === 'image/png' ? '.png' : attachment.contentType === 'image/jpeg' ? '.jpg' : attachment.contentType === 'application/json' ? '.json' : attachment.contentType?.startsWith('text/') ? '.txt' : '.bin';
  fs.mkdirSync(directory, { recursive: true });
  const target = path.join(directory, `${sequence}${extension}`);
  const bytes = attachment.path ? fs.readFileSync(attachment.path) : attachment.body!;
  fs.writeFileSync(target, bytes);
  return { name: attachment.name, path: target, sha256: createHash('sha256').update(bytes).digest('hex') };
}
