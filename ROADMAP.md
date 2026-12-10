# Research campaigns and milestone gates

Execute in order of dependencies, prioritizing C01. Parallel work is permissible only where it serves these campaigns. Each gate ends with a committed report (positive or negative), exact reproduction instructions, and updated STATE.md. A negative result can close a bounded experiment; it cannot close an unproved conjecture.

| Campaign | Milestones / acceptance gates | State |
|---|---|---|
| C00 Foundations | M00 problem, domain, claims, implementation policy, roadmap and resumable state committed; M01 literature audit with primary citations and precise theorem hypotheses | M00 complete; M01 bounded audit delivered; priority/source gaps remain |
| C01 Explicit Taylor coefficients (primary) | M02 derive finite recurrence; M03 independently validate low orders and Rust implementation on exact/special cases; M04 finite nonrecursive expression for general coefficient with indexing and proof; M05 simplify via rooted trees, partitions, graph symmetries and factorization, quantify expression growth | M02–M05 derived; compiled QA passed |
| C02 Symmetries and reduction | M06 center-of-mass, Jacobi coordinates, scaling and permutation covariance; M07 coefficient conservation identities and reduced recurrence | Initial investigation complete; follow-ups tracked in STATE |
| C03 Analyticity and singularities | M08 prove explicit local convergence lower bound; M09 map complex-time singularities with controlled experiments; M10 collision regularization, compare ordinary and regularized time | Initial investigations complete; singularity certification open |
| C04 Resummation and representations | M11 compare Padé, conformal maps and analytic continuation on declared benchmark suite; M12 investigate special-function families and prove or rule out specific ansätze | Initial investigations complete; global continuation and explicit elimination open |
| C05 Operator algebra | M13 derive Lie/B-series and commutator structure; M14 test reductions, finite-dimensional closure hypotheses and compare explicit coefficient formulas | Initial investigations complete; proof review open |
| C06 Exact families and numerical reference | M15 independent high-precision integrator and invariant/error suite; M16 Euler/Lagrange and figure-eight benchmarks (distinguish exact vs approximate initial conditions); M17 generalization and reproducibility | M15–M17 initial gates passed |
| C07 Formal mathematics | M18 choose proven, stable lemmas from C01/C02/C03; M19 formalize with Lean/mathlib, no sorry in claimed results; M20 independently check assumptions and theorem statements | M18–M20 bounded initial formalization tranche complete |
| C08 Synthesis | M21 compare against literature, record genuinely new results or negative findings; M22 prepare paper-quality proofs and experiments; M23 evaluate general analytical representation against agreed closed-form criteria | M21 bounded comparison, M22 manuscript and M23 final assessment delivered |

**Initial campaign status:** closed as bounded research execution. All 24 milestones addressed; unresolved mathematical questions are recorded rather than marked solved. See [final assessment](research/final-assessment.md). No additional active campaign.

## Closed-form ladder
L0: numerical integration. L1: explicit recursive local series. L2: finite nonrecursive expression for each coefficient. L3: rigorously convergent series with continuation and explicit error bounds. L4: finite composition of known or independently characterized functions with substantive evaluation or identities. L5: uniform general representation with specified time/collision domain. No implication from L2 to L4; a renamed solution operator alone does not count.

## Guardrails
Begin with Newtonian point masses, G>0, positive masses, real 3D data and no initial collision. Local complex-time continuation uses the bilinear dot product, with branches fixed at the initial state. Global representations must state collision handling, time domain, and angular-momentum restrictions. Do not conflate chaos, nonintegrability and impossibility of every closed form. Do not claim novelty until a literature comparison is complete.
