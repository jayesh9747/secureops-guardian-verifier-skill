import { isDeepStrictEqual } from 'node:util';

import { verifierSkillSpec } from './spec.mjs';

export function assertProductSpecMatches(productMetadata, productScope) {
  const expectedMetadata = {
    pack_id: verifierSkillSpec.pack_id,
    pack_version: verifierSkillSpec.pack_version,
    source_revision: verifierSkillSpec.source_revision,
  };
  if (!isDeepStrictEqual(productMetadata, expectedMetadata)) {
    throw new Error('Compiled product verifier metadata does not match the skill spec.');
  }
  if (!isDeepStrictEqual(productScope, verifierSkillSpec.supported_guardian_scope)) {
    throw new Error('Compiled product verifier scope does not match the skill spec.');
  }
}
