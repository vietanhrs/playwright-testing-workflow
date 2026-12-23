export function validateWorkflowFlow(readme, workflow) {
  const errors = [];
  const nodes = text => [...text.matchAll(/\w+\["(\d+)\. ([^"]+)"\]/g)].map(match => `${match[1]}. ${match[2]}`);
  const table = [...workflow.matchAll(/^\| (\d+\. [^|]+?) \|/gm)].map(match => match[1].trim());
  const expected = nodes(workflow);
  if (expected.length !== 7 || expected.some((label, index) => !label.startsWith(`${index + 1}. `))) errors.push('Workflow diagram must enumerate seven ordered stages');
  if (JSON.stringify(expected) !== JSON.stringify(table)) errors.push('Workflow stage table does not match its diagram');
  if (JSON.stringify(expected) !== JSON.stringify(nodes(readme))) errors.push('README diagram does not match the workflow diagram');
  return errors;
}
