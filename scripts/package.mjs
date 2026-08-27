import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { assertProductSpecMatches } from './product-spec.mjs';
import { verifierSkillSpec } from './spec.mjs';

const productRootArgument = process.argv[2];
if (productRootArgument === undefined) {
  throw new Error('Usage: npm run build -- <secureops-guardian-product-root>');
}

const repositoryRoot = resolve(import.meta.dirname, '..');
const skillRoot = resolve(repositoryRoot, 'guardian-network-egress-v1');
const productRoot = resolve(productRootArgument);

execFileSync('pnpm', ['build'], { cwd: productRoot, stdio: 'inherit' });
const compiledProductSpec = await import(
  `${pathToFileURL(resolve(productRoot, 'packages/shared/dist/verifier-pack-metadata.js')).href}?packaging=${Date.now()}`
);
assertProductSpecMatches(
  compiledProductSpec.VERIFIER_PACK_METADATA,
  compiledProductSpec.VERIFIER_PACK_SCOPE,
);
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
  ...verifierSkillSpec,
  files: await Promise.all(
    verifierSkillSpec.files.map(async (path) => ({
      path,
      sha256: createHash('sha256').update(await readFile(resolve(skillRoot, path))).digest('hex'),
    })),
  ),
};

await writeFile(resolve(skillRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
