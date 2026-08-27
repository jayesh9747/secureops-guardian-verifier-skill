import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const productRootArgument = process.argv[2];
if (productRootArgument === undefined) {
  throw new Error('Usage: npm run build -- <secureops-guardian-product-root>');
}

const repositoryRoot = resolve(import.meta.dirname, '..');
const skillRoot = resolve(repositoryRoot, 'guardian-network-egress-v1');
const productRoot = resolve(productRootArgument);
const files = [
  'SKILL.md',
  'verifier.bundle.cjs',
  'fixtures/expected-contract.json',
  'fixtures/suspect.yaml',
  'fixtures/deny-all.yaml',
  'fixtures/last-good.yaml',
];

execFileSync('pnpm', ['bundle:verifier'], { cwd: productRoot, stdio: 'inherit' });

await mkdir(resolve(skillRoot, 'fixtures'), { recursive: true });
await copyFile(
  resolve(productRoot, 'packages/policy-verifier/dist/cli.bundle.cjs'),
  resolve(skillRoot, 'verifier.bundle.cjs'),
);
for (const name of ['expected-contract.json', 'suspect.yaml', 'deny-all.yaml', 'last-good.yaml']) {
  await copyFile(
    resolve(productRoot, 'packages/policy-verifier/fixtures', name),
    resolve(skillRoot, 'fixtures', name),
  );
}

const manifest = {
  schema_version: 1,
  pack_id: 'k8s-network-egress-v1',
  pack_version: '1.0.0',
  source_revision: 'guardian-network-egress-v1.0.0',
  supported_guardian_scope: {
    repository: 'jayesh9747/guardian-demo-checkout',
    base_branch: 'main',
    suspect_commit_sha: '7b2f2ad51f9ef97334176fbfed3138465b62fcdb',
    target_file: 'k8s/checkout-networkpolicy.yaml',
    api_version: 'networking.k8s.io/v1',
    kind: 'NetworkPolicy',
    verifier_subset: 'guardian-network-egress-v1',
  },
  files: await Promise.all(
    files.map(async (path) => ({
      path,
      sha256: createHash('sha256').update(await readFile(resolve(skillRoot, path))).digest('hex'),
    })),
  ),
};

await writeFile(resolve(skillRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
