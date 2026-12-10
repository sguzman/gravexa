# M22: Consolidated research package

The primary manuscript is [Sharp uniform scalar differential orders in spatial Newtonian three-body dynamics](sharp-scalar-order-manuscript.md). It consolidates the exact scope, analytic upper/lower proof, two independent certificate algorithms, fixtures and residues, local reconstruction corollary, elimination input specification, references and limitations. The manuscript replaces neither the underlying data nor the original reports. No external submission.

## Companion results

| Result | Proof and evidence | Scope |
|---|---|---|
| Newtonian Taylor recurrence and finite coefficient formula | [Coefficients](coefficients.md), [rooted trees](rooted-trees.md), [typed trees](typed-trees.md), [generating function](second-order-generating-function.md) | Exact local coefficients, classical tree framework; not a finite-function representation |
| Explicit convergence disk and tail | [Local convergence](local-convergence.md), [review](convergence-review.md) | Analytic proof under collision-free real initial data; sufficient bound, not sharp |
| Singularities and resummation | [Collapse](collapse-control.md), [conjugate fit](conjugate-estimator.md), [precision diagnostics](precision-diagnostics.md), [sweep](resummation-sweep.md) | Exact control and numerical candidates; no general singularity certification |
| Polynomial lift and binary regularization | [Regularization](regularization.md), [Levi-Civita](levi-civita.md) | Local polynomial lift, planar separated binary regularization; no universal collision continuation |
| Drift-kick nonclosure | [Operator algebra](operator-algebra.md), [compression](operator-compression.md) | Draft proof for specific generators; no obstruction for arbitrary representations |
| Numerical references and exact families | [High precision](high-precision.md), [exact families](exact-families.md), [reproducibility](reproducibility.md) | Independent numerical controls, not certified global error |
| Formal verification | [Scope audit](formal-scope-audit.md) | 36 compiled Lean declarations, not full analytic theorem |

## Preparation audit

Re-executed the exact rational verifier core fetched from scripts/verify-jet-rank.mjs with the committed jet-rank.json input. Output equals jet-rank-independent.json byte-for-value after JSON serialization: 12 certificates, 1440 matrix entries. The latest hosted formal/research workflows at 6a4d906 both succeeded. The manuscript uses the real transverse Gram argument to avoid introducing a complex rotation chart; it states the rational localization explicitly and distinguishes polynomial order from degree and reconstruction from a global inverse. The manuscript is Markdown, not a typeset PDF; no independent peer review or external priority check completed during this turn. The overall contribution assessment remains provisional. Next M23 evaluate the original closed-form ladder against the completed package and identify unfulfilled goals without pretending a general solution.

## Campaign close
M23 final ladder evaluation: [final-assessment.md](final-assessment.md). The initial campaign is closed; the full general closed-form objective remains unresolved.
