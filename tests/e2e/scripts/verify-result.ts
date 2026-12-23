import { verifyLatest } from './lib/result-verification.js';
try {
  const report = verifyLatest();
  console.log(`Verified ${report.runId}: ${report.verdict} (${report.selected}/${report.requested.length} cases)`);
  if (report.verdict !== 'PASS') process.exitCode = 1;
} catch (error) { console.error(`ERROR: ${String(error)}`); process.exitCode = 1; }
