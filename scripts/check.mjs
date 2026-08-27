import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { verifierSkillSpec } from './spec.mjs';

const skillRoot = resolve(import.meta.dirname, '..', 'guardian-network-egress-v1');
const manifestBytes = await readFile(resolve(skillRoot, 'manifest.json'));
const manifest = JSON.parse(manifestBytes.toString('utf8'));
const { files: manifestFiles, ...manifestIdentity } = manifest;
const { files: requiredFiles, ...requiredIdentity } = verifierSkillSpec;

if (
  JSON.stringify(manifestIdentity) !== JSON.stringify(requiredIdentity) ||
  JSON.stringify(manifestFiles.map(({ path }) => path)) !== JSON.stringify(requiredFiles)
) {
  throw new Error('Verifier skill manifest identity or exact file set is invalid.');
}

for (const file of manifestFiles) {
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
    files: manifestFiles,
  })}\n`,
);
