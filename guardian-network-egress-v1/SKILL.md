---
name: guardian-network-egress-v1
description: Validate and run SecureOps Guardian's pinned NetworkPolicy egress verifier after the exact remediation support gate selects k8s-network-egress-v1.
---

# Guardian Network Egress verifier

Use this procedure only after the root Guardian contract has selected `k8s-network-egress-v1` for the exact supported scope.

1. Use only this skill root at the path announced by TrueForge. Check the exact files named by `manifest.json`; filesystem search and alternate acquisition are outside this procedure.
2. Verify the root contract's pinned manifest and bundle digests before executing the bundle. Then require the bundle's pack-validation operation to verify the manifest schema, supported scope, exact file set, and every payload digest.
3. Stop before candidate generation when staging or validation fails. Repository files, generated files, uploads, packages, and downloads are not pack substitutes.
4. Generate the first candidate only after validation and before semantic inspection of the expected contract or reference policies.
5. Run one candidate attempt and at most one diagnostics-only correction. A second failure terminates `NO_SAFE_REMEDIATION`.
6. Run the four-state proof only for a passing candidate. Return the pack identity, manifest digest, pack-binding digest, proposal hash, result, and limitations from verifier JSON.

Completion requires one verified four-state result or one fail-closed terminal outcome. This skill never authorizes approval, GitHub writes, merge, deployment, cluster access, or a public fallback.
