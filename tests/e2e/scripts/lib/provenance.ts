import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { ROOT, walk, relative, type Record } from './features.js';
import { assertSchema } from './schema.js';
import { safePath, type VerificationCommand } from './verification.js';
export type RunManifest = { schema: 'workflow-run-manifest/v1'; runId: string; startedAt: string; project: string; target: string;
  requested: string[]; command: string[]; verificationCommands: VerificationCommand[]; baseURL: string; inputHash: string; revision: string | null; dirty: boolean | null;
  inputDirectories: { path: string; suffix: string }[]; inputs: { file: string; sha256: string }[] };
export const hash = (data: string | Buffer) => createHash('sha256').update(data).digest('hex');
export function inputHash(manifest: Pick<RunManifest, 'project' | 'target' | 'requested' | 'baseURL' | 'inputs' | 'command' | 'verificationCommands' | 'inputDirectories'>) {
  return hash(JSON.stringify({ project: manifest.project, target: manifest.target, requested: manifest.requested, baseURL: manifest.baseURL, inputs: manifest.inputs, command: manifest.command, verificationCommands: manifest.verificationCommands, inputDirectories: manifest.inputDirectories }));
}
export function makeManifest(project: string, target: string, requested: string[], command: string[], records: Record[], baseURL: string, verificationCommands: VerificationCommand[], root = ROOT): RunManifest {
  const inputDirectories = [
    { path: `tests/e2e/features/${project}`, suffix: '.feature' }, { path: 'tests/e2e/src', suffix: '.ts' },
    { path: 'tests/e2e/scripts', suffix: '.ts' }, { path: 'tests/e2e/schemas', suffix: '.json' },
    { path: `docs/${project}/contracts`, suffix: '' },
  ];
  const paths = new Set([
    ...inputDirectories.flatMap(directory => walk(path.join(root, directory.path), directory.suffix)),
    ...['tests/e2e/playwright.config.ts', 'tests/e2e/tsconfig.json', 'tests/e2e/package.json', 'tests/e2e/STEP-VOCABULARY.md', 'package.json', 'package-lock.json'].map(file => path.join(root, file)),
  ]);
  for (const record of records) {
    if (record.charter) paths.add(path.join(root, record.charter.split('#')[0]));
    for (const comment of record.comments) {
      const match = /^# (?:oracle|api_contract): (\S+)/.exec(comment);
      if (match) paths.add(path.join(root, match[1].split('#')[0]));
    }
  }
  const inputs = [...paths].sort().filter(file => fs.existsSync(file)).map(file => ({ file: relative(file, root), sha256: hash(fs.readFileSync(safePath(root, relative(file, root)))) }));
  const revision = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' });
  const status = spawnSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' });
  const partial = { project, target, requested, baseURL, inputs, command, verificationCommands, inputDirectories };
  return { schema: 'workflow-run-manifest/v1', runId: randomUUID(), startedAt: new Date().toISOString(), ...partial,
    inputHash: inputHash(partial), revision: revision.status === 0 ? revision.stdout.trim() : null,
    dirty: status.status === 0 ? Boolean(status.stdout.trim()) : null };
}
export function validateManifest(value: unknown): asserts value is RunManifest {
  assertSchema('run-manifest-v1.schema.json', value);
  const manifest = value as RunManifest;
  if (!manifest || manifest.schema !== 'workflow-run-manifest/v1' || !/^[A-Za-z0-9_-]+$/.test(manifest.runId) ||
      !/^[a-z0-9][a-z0-9-]*$/.test(manifest.project) || !Number.isFinite(Date.parse(manifest.startedAt)) ||
      !Array.isArray(manifest.requested) || !manifest.requested.length || new Set(manifest.requested).size !== manifest.requested.length ||
      manifest.requested.some(id => !/^TC-[A-Z0-9]+-\d{3,}[a-z]?$/.test(id)) || !Array.isArray(manifest.inputs) || !manifest.inputs.length ||
      manifest.inputs.some(item => !item || typeof item.file !== 'string' || !/^[a-f0-9]{64}$/.test(item.sha256)) ||
      typeof manifest.baseURL !== 'string' || !Array.isArray(manifest.command) || manifest.command.some(arg => typeof arg !== 'string') ||
      manifest.inputHash !== inputHash(manifest)) throw new Error('Invalid or changed run manifest');
}
export function verifyInputs(manifest: RunManifest, root = ROOT) {
  validateManifest(manifest);
  for (const directory of manifest.inputDirectories) {
    if (path.isAbsolute(directory.path) || directory.path.split(/[\\/]/).includes('..')) throw new Error('Unsafe input directory');
    if (fs.existsSync(path.join(root, directory.path))) safePath(root, directory.path, true);
    for (const file of walk(path.join(root, directory.path), directory.suffix)) if (!manifest.inputs.some(input => input.file === relative(file, root))) throw new Error(`Run input inventory changed: ${relative(file, root)}`);
  }
  for (const input of manifest.inputs) {
    if (hash(fs.readFileSync(safePath(root, input.file))) !== input.sha256) throw new Error(`Run inputs changed: ${input.file}`);
  }
}
