export type CaseResult = {
  id: string; title: string; outcome: string; expectedStatus: string; tags: string[];
  file?: string; browser?: string; boundary?: 'mocked-api' | 'live-api' | 'browser-only';
  attempts: { status: string; retry: number; errors: string[]; attachments: { name: string; path?: string; sha256?: string }[] }[];
};
export function requestedIds(value: string | undefined): string[] | undefined {
  if (value === undefined) return undefined;
  const ids = value.split(/[\s,]+/).filter(Boolean).map(id => id.replace(/^@/, ''));
  if (!ids.length || ids.some(id => !/^TC-[A-Z0-9]+-\d{3,}[a-z]?$/.test(id)) || new Set(ids).size !== ids.length) throw new Error('REQUESTED_TC_IDS must contain unique valid TC IDs');
  return ids;
}
export function assessGate(status: string, cases: CaseResult[], errors: string[] = [], requested?: string[]) {
  const reasons: string[] = [...errors];
  let infrastructure = errors.length > 0;
  const error = (message: string) => { infrastructure = true; reasons.push(message); };
  if (status !== 'passed') reasons.push(`Runner status: ${status}`);
  if (status === 'timedout' || status === 'interrupted') infrastructure = true;
  if (!cases.length) error('No tests selected');
  const selected = cases.map(item => item.id);
  for (const id of new Set(selected)) if (selected.filter(value => value === id).length !== 1) error(`Duplicate result for TC ID: ${id}`);
  if (requested) {
    if (!requested.length || new Set(requested).size !== requested.length) error('Requested scope must be nonempty and unique');
    for (const id of requested) if (!selected.includes(id)) error(`Requested TC did not run: ${id}`);
    for (const id of selected) if (!requested.includes(id)) error(`Unexpected TC outside requested scope: ${id}`);
  }
  for (const item of cases) {
    if (!/^TC-[A-Z0-9]+-\d{3,}[a-z]?$/.test(item.id)) error(`Missing or invalid TC ID: ${item.title}`);
    if (!item.attempts.length || item.attempts.some(attempt => attempt.status === 'skipped' || attempt.status === 'interrupted')) error(`${item.id}: did not execute completely`);
    if (item.outcome !== 'expected' || item.expectedStatus !== 'passed' || item.attempts.length !== 1 ||
        item.attempts[0]?.status !== 'passed' || item.attempts[0]?.retry !== 0 || item.attempts[0]?.errors.length) {
      reasons.push(`${item.id || item.title}: not a first-attempt pass (${item.outcome})`);
    }
    if (item.tags.includes('@known-fail')) reasons.push(`${item.id}: active known-fail requires review`);
  }
  return { verdict: infrastructure ? 'ERROR' : reasons.length ? 'FAIL' : 'PASS', reasons } as const;
}
