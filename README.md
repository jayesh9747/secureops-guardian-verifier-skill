# SecureOps Guardian verifier skill

This repository packages the pinned `guardian-network-egress-v1` TrueForge skill used by SecureOps Guardian.

The initial `main` commit is the inert materialization fixture used to prove TrueForge's runtime-announced mount path. The production bundle is reviewed on `expansion-phase-2/verifier-skill-bundle` and remains unmerged until the product phase is accepted.

Build from the SecureOps Guardian product worktree and verify the result:

```sh
npm run build -- ../secureops-guardian
npm run check
```

The build invokes the product's pinned `bundle:verifier` command, copies only the six declared payload files, and writes their SHA-256 values into `manifest.json`. Runtime registration pins the skill repository to the exact reviewed commit rather than a moving branch.
