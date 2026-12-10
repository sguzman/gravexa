# M23 — Final assessment of the original research objectives

Initial campaign closed 2026-12-10. The goal was an explicit analytical representation of spatial Newtonian three-body trajectories for arbitrary positive masses and collision-free initial data, prioritizing coefficient formulas and ultimately a finite special-function form. The planned investigation is complete; that ultimate mathematical goal is not achieved. This is a stopping point, not a proof of impossibility.

## Closed-form ladder: final disposition

| Level | Disposition | Evidence and boundary |
|---|---|---|
| L0 Numerical integration | Achieved on declared benchmarks | Independent high-precision integration, exact central-configuration controls, approximate figure-eight, force-gradient comparisons. No universal certified integrator. |
| L1 Explicit recursive local series | Achieved | Triangular Newtonian recurrence, implemented in Rust, checked against exact and independent calculations. |
| L2 Finite nonrecursive formula per coefficient | Achieved as a mathematical derivation | Increasing parent maps with explicit gravitational derivative partitions, compressed rooted shapes and drift-kick words. The number of terms grows; this is not a finite formula for an entire trajectory. |
| L3 Convergent representation with continuation and error bounds | Local component achieved; full level partial | Explicit complex-time disk and exact Taylor truncation bound. Recentered continuation investigated; no certified propagated numerical errors, arbitrary-interval validated evaluator or universal collision continuation. |
| L4 Finite composition of characterized special functions | Not achieved in general | Exact special families exist; bounded ansätze excluded and scalar differential order constrained. No general finite special-function representation or impossibility theorem. |
| L5 Uniform general representation with specified time/collision domain | Not achieved | No general representation including all requested initial data and collision handling. Sundman's classical regularized result has a different scope and is not a new project result. |

The highest fully attained level is L2. The explicit local portion of L3 is a substantial extension of L2. L3 must not be marked fully attained based only on a local proof or approximate Padé continuation.

## What the exact local answer actually looks like

For pair displacement $d_{ij}=p_j-p_i$ and relative velocity $w_{ij}=v_j-v_i$, the first coefficients are

$$
r_i(t)=p_i+v_it+
\frac{Gt^2}{2}\sum_{j\ne i}\frac{m_jd_{ij}}{\|d_{ij}\|^3}
+\frac{Gt^3}{6}\sum_{j\ne i}m_j\left(
\frac{w_{ij}}{\|d_{ij}\|^3}
-\frac{3d_{ij}(d_{ij}\cdot w_{ij})}{\|d_{ij}\|^5}
\right)+\cdots.
$$

All higher coefficients have a finite nonrecursive expression from the increasing-tree formula in [rooted-trees.md](rooted-trees.md), with each gravity derivative evaluated by a finite sum over singleton/pair partitions. This is an exact infinite series rather than a finite elementary or special-function composition. In practice the triangular recurrence in [coefficients.md](coefficients.md) avoids the combinatorial expansion.

Let $\delta$ be the minimum initial separation, $V$ the maximum initial speed, $M$ total mass and $\rho=\delta/8$. The local convergence proof gives

$$
T=\min\left(\frac{\rho}{2V},
\sqrt{\frac{\rho\delta^2}{5GM}},
\sqrt{\frac{\delta^3}{100GM}}\right),
$$

with the first entry interpreted as infinity for $V=0$. For exact coefficients through degree $N$, the position truncation error is at most

$$
\frac{\rho(|t|/T)^{N+1}}{1-|t|/T}\quad (|t|<T).
$$

See [local-convergence.md](local-convergence.md). This is a sufficient bound, not the exact radius, and excludes coefficient roundoff. At every collision-free real state the same theorem can be recentered with updated data. On a compact subinterval of an existing collision-free solution, separations have a positive minimum and speeds a finite maximum, so these local lower bounds have a positive uniform minimum; finitely many overlapping exact analytic series suffice for that interval. This conditional observation is a consequence of the existing bound, not an implemented certified numerical continuation scheme. The latter would need enclosures of state, separation and velocity and rigorous propagation of numerical errors.

## Main research results and boundaries

- The leading candidate theorem is the sharp universal autonomous polynomial differential order 11 for a fixed-axis projection and 9 for squared pair distance, for the certified mass ratios and generic positive masses. Upper bounds apply to all positive masses. The statement concerns unrestricted collision-free initial conditions with constant coefficients permitted to depend on fixed masses and G; it is not a trajectory-specific minimum order.
- The lower-bound finite evidence consists of 1440 matching modular Jacobian entries, twelve matching nonzero determinants and Lean proofs of the twelve literal determinant certificates. The analytic provenance, specialization and rank argument have been written but are not a single Lean theorem or independently peer reviewed.
- Local reconstruction modulo rotation follows in the draft argument at full-rank locally free states. No explicit inverse or global uniqueness.
- Second-order tree pruning reduces 4766 untyped shapes to 275 position-admissible shapes at degree 12. This is an expression count, not a runtime improvement; Nyström tree structure is classical.
- Specific drift/kick vector fields have a draft infinite-dimensional Lie-closure proof. This does not rule out all alternative representations.
- Complex conjugate singularity fits and eight Padé denominator-zero brackets survived high-precision recomputation. These are not rigorous complex singularity or pole certificates. Padé endpoint accuracy cannot guarantee a safe continuation path.
- No arbitrary-precision integration benchmark or formal support proof is evidence of novelty by itself. The bounded literature audit did not establish priority.

## Final deliverables and reproduction

The main research manuscript is [sharp-scalar-order-manuscript.md](sharp-scalar-order-manuscript.md). The [synthesis index](synthesis.md) links all companion work. [contribution-assessment.md](contribution-assessment.md) distinguishes precedents and possible contributions; [formal-scope-audit.md](formal-scope-audit.md) records the machine-proof scope.

At the final pre-close source revision 27f4cd38856861afb919be2e516ac36cc1ff145a, hosted Research QA run 48577192767 and Formal mathematics run 48577192454 both completed successfully. The previously audited coverage is 25 Rust tests, strict formatting and Clippy, eleven experimental datasets (nine strict and two with scoped binary64 tolerances), exact Lean-data handoff, Nix lock stability, and 36 Lean declarations (24 principal and 12 supporting inverse equalities). All 24 principal axiom reports have been matched to hosted logs. Nix shell realization and independent mathematical peer review remain unverified.

Reproduce from the project root:

~~~sh
bash scripts/check.sh
node scripts/reproduce.mjs
node scripts/verify-lean-certificate-handoff.mjs
lake build
lake env lean Gravexa/Algebra.lean
lake env lean Gravexa/JetCertificates.lean
lake env lean Gravexa/LiftDerivatives.lean
~~~

Use the pinned Lean/mathlib environment; obtain mathlib cache if needed. See the reproducibility and formalization reports for exact scope. The closing commit changes documentation only and does not claim a new execution result.

## Initial milestone disposition and stopping condition

M00–M23 have each been addressed by a committed investigation or bounded review; the original planned execution is closed. This does not turn unproved conjectures, partial validation or open priority questions into completed mathematical results. M01 and M21 are bounded audits rather than exhaustive priority reviews; M09–M11 and M12 have explicit unresolved certification/representation questions; M18–M20 cover selected verified statements, not every proof in the project. M23 evaluates the unchanged initial ladder and records its unfulfilled levels.

Potential future research, not automatically authorized or active:
1. Independent mathematical review of the sharp-order manuscript and focused priority verification.
2. Explicit minimal-order eliminants, perhaps first on reduced special systems, with realistic resource bounds.
3. Certified Taylor continuation and complex singularity isolation.
4. Full analytic Lean provenance of the Jacobians and invariant-field/submersion argument.
5. Additional mass-ratio sharpness cases, especially any exceptional algebraic locus, or alternative finite-function representations.

No additional campaign is started, no outside communication is initiated, and no external submission is claimed. Await a new research objective before reopening the project.
