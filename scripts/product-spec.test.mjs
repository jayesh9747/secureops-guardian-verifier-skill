import assert from 'node:assert/strict';
import test from 'node:test';

import { assertProductSpecMatches } from './product-spec.mjs';
import { verifierSkillSpec } from './spec.mjs';

const productMetadata = {
  pack_id: verifierSkillSpec.pack_id,
  pack_version: verifierSkillSpec.pack_version,
  source_revision: verifierSkillSpec.source_revision,
};
const productScope = verifierSkillSpec.supported_guardian_scope;

test('accepts product metadata and scope that match the skill spec', () => {
  assert.doesNotThrow(() => assertProductSpecMatches(productMetadata, productScope));
});

test('rejects a stale product pack version before packaging', () => {
  assert.throws(
    () => assertProductSpecMatches({ ...productMetadata, pack_version: '0.0.0' }, productScope),
    /metadata does not match/u,
  );
});

test('rejects a divergent product scope before packaging', () => {
  assert.throws(
    () => assertProductSpecMatches(productMetadata, { ...productScope, target_file: 'wrong.yaml' }),
    /scope does not match/u,
  );
});
