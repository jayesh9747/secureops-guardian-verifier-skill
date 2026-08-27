export const verifierSkillSpec = Object.freeze({
  schema_version: 1,
  pack_id: 'k8s-network-egress-v1',
  pack_version: '1.0.1',
  source_revision: 'guardian-network-egress-v1.0.1',
  supported_guardian_scope: Object.freeze({
    repository: 'jayesh9747/guardian-demo-checkout',
    base_branch: 'main',
    suspect_commit_sha: '7b2f2ad51f9ef97334176fbfed3138465b62fcdb',
    target_file: 'k8s/checkout-networkpolicy.yaml',
    api_version: 'networking.k8s.io/v1',
    kind: 'NetworkPolicy',
    verifier_subset: 'guardian-network-egress-v1',
  }),
  files: Object.freeze([
    'SKILL.md',
    'verifier.bundle.cjs',
    'fixtures/expected-contract.json',
    'fixtures/suspect.yaml',
    'fixtures/deny-all.yaml',
    'fixtures/last-good.yaml',
  ]),
});
