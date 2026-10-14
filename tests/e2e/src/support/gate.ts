export type CaseResult = {
  id: string; title: string; outcome: string; expectedStatus: string; tags: string[];
  attempts: { status: string; retry: number; errors: string[]; attachments: { name: string; path?: string }[] }[];
};
export function assessGate(status: string, cases: CaseResult[], errors: string[] = []) {
  const reasons: string[] = [...errors];
  if (status !== 'passed') reasons.push(`Runner status: ${status}`);
  if (!cases.length) reasons.push('No tests selected');
  for (const item of cases) {
    if (!item.id) reasons.push(`Missing TC ID: ${item.title}`);
    if (item.outcome !== 'expected' || item.expectedStatus !== 'passed' ||
        item.attempts.length !== 1 || item.attempts[0]?.status !== 'passed') {
      reasons.push(`${item.id || item.title}: not a first-attempt pass (${item.outcome})`);
    }
    if (item.tags.includes('@known-fail')) reasons.push(`${item.id}: active known-fail requires review`);
  }
  return { verdict: reasons.length ? 'FAIL' : 'PASS', reasons } as const;
}
