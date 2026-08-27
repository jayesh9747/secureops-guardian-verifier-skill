import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const skillRoot = resolve(import.meta.dirname, '..', 'guardian-network-egress-v1');
const manifestBytes = await readFile(resolve(skillRoot, 'manifest.json'));
const manifest = JSON.parse(manifestBytes.toString('utf8'));
const requiredFiles = [
  'SKILL.md',
  'verifier.bundle.cjs',
  'fixtures/expected-contract.json',
  'fixtures/suspect.yaml',
  'fixtures/deny-all.yaml',
  'fixtures/last-good.yaml',
];

if (
  manifest.schema_version !== 1 ||
  manifest.pack_id !== 'k8s-network-egress-v1' ||
  manifest.pack_version !== '1.0.0' ||
  manifest.source_revision !== 'guardian-network-egress-v1.0.0' ||
  JSON.stringify(manifest.files.map(({ path }) => path)) !== JSON.stringify(requiredFiles)
) {
  throw new Error('Verifier skill manifest identity or exact file set is invalid.');
}

for (const file of manifest.files) {
  const digest = createHash('sha256')
    .update(await readFile(resolve(skillRoot, file.path)))
    .digest('hex');
  if (digest !== file.sha256) {
    throw new Error(`Verifier skill digest mismatch: ${file.path}`);
  }
}

process.stdout.write(
  `${JSON.stringify({
    outcome: 'VERIFIER_SKILL_VALID',
    manifest_sha256: createHash('sha256').update(manifestBytes).digest('hex'),
    files: manifest.files,
  })}\n`,
);
