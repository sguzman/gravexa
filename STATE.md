# Resumption state

- Project: Gravexa; branch main; research owner: sguzman; delegated repository execution by assistant.
- Objective: analytical Newtonian three-body trajectories; explicit coefficient dynamics first.
- Active: C00/M00 and C01/M02–M03. Bootstrap contains derivation and candidate Rust baseline. Literature audit M01 is pending, not verified.
- Next action: run Nix QA/CI if available; independently derive and test coefficients through at least order 4 (including jerk), compare against circular two-body limit and Lagrange equilateral orbit, document evidence and correct failures. Then pursue M04 via multivariate chain-rule/rooted-tree finite sums, not just renaming recursion.
- Known limitations: local Taylor series only; f64 baseline, no rigorous truncation bounds, no general closed form, no novel theorem established. Lean not yet initialized. Nix lock and runtime verification pending until tool execution is available.
- Human action: none for mathematical planning; if remote CI unavailable, batch local verification request instead of repeated manual commands.
- On resume: inspect main HEAD, this file, ROADMAP and claim ledger; reconcile evidence, do not duplicate completed work.
