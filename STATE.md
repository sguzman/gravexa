# Resumption state

- Gravexa main; explicit analytical Newtonian trajectories, coefficients first.
- M00 persisted; M02–M08 analytical derivations and JS checks documented.
- M09 candidate conjugate singularities unproved; M10 analytical/JS baseline complete. M11 eight suspect Padé zeros reproduced at 50/80 digits, no interval certificate.
- M12 sharp generic uniform scalar differential orders 11/9, exact computational certificates independently verified; elimination formulated, not expanded; independent analytical review pending.
- M13/M14 operator grading, Lie nonclosure draft proof, force-gradient benchmark. M15/M16 high precision integrator and exact/approximate solution family controls complete as initial investigations.
- M17: CI 48426673977 compiled and passed all 25 Rust tests; Nix lock resolution passed; formatting and two Clippy errors failed, Node replay 9/11 (force-gradient and resummation mismatches). Applied actual rustfmt log diffs with exact old-context verification, replaced two indexed loops with slice iterators, persisted runner-generated flake.lock. Added scoped numerical tolerances for two binary64 scripts, exact comparison preserved for remaining nine; new CI not yet verified. See research/reproducibility.md.
- Next: check new CI, inspect remaining discrepancies with diagnostic output if needed; advance M01 literature audit while CI runs. C07 formalization gated on stable claims. No general closed form or novelty claimed. Human action none now.
