# Claim ledger

| ID | Statement | Classification / evidence |
|---|---|---|
| K01 | Collision-free initial data admit a unique local analytic solution | Standard analytic ODE theorem; precise reference pending |
| K02 | The triangular recurrence in coefficients.md follows from the Newton equations | Derived on paper; independent review pending |
| K03 | Finite binomial/composition formula for inverse-distance coefficients | Derived by generalized binomial theorem; not novel; test pending |
| K04 | Mass-weighted trajectory coefficients vanish beyond degree one | Derived from pair force cancellation; compiled tests passed |
| H01 | Pair labels and rooted-tree/partition combinatorics may yield useful explicit nonrecursive trajectory formulas | Hypothesis, not a result |
| H02 | Resummation or special functions may produce useful representations | Hypothesis, not a result |

| K05 | Increasing-tree finite coefficient formula and explicit gravity derivatives | Derived; JS comparison through degree 7; standard elementary differential framework |
| K06 | Shape multiplicity and second-order support pruning | Derived; JS counts through 12 and pruning through 9; compiled tests passed |
| K07 | Formal Euler product for position-admissible shape counts | Derived; exact integer computation through degree 30 |
| K08 | Edge-space gravity equation and rank-two interaction matrix | Derived; JS comparison through degree 19; no novelty claimed |

| K09 | Uniform autonomous scalar differential-algebraic relation of order at most 11 for a fixed relative-position component, at most 9 for squared distances | Derived by rotational invariant function fields; independent proof review pending |
| K10 | Bounded autonomous nonlinear jet-polynomial ansätze excluded for two rational fixtures | Exact modular full-rank computation; independent implementation pending |

| K11 | The uniform autonomous differential order bounds 11 and 9 are sharp for mass tuples (1,2,3) and (1,1,1), G=1; also for generic positive masses | Draft proof via exact modular nonzero Jacobian minors; all 12 determinants and 1440 entries independently verified using rational polynomial lifting; analytic review pending |
| K12 | Seven algebraic support lemmas in Gravexa/Algebra.lean | Lean build, leanchecker and axiom audit passed in run 48439787143; analytic implications not formalized |
| K13 | Twelve selected literal modular Jacobian minors have nonzero determinants | Lean build, leanchecker and axiom checks passed in run 48450041504; exact JS handoff from independent recurrence data passed research QA 48450041284; full analytic provenance not machine verified |
| K14 | Five scalar calculus lemmas for the lifted force and inverse-distance variation | Lean build, leanchecker and axiom checks passed in run 48451283716; global constraint assumption in inverse_distance_derivative, no full trajectory theorem |

## Literature audit queue (M01)
Verify primary sources and exact hypotheses for Bruns' algebraic integrals, Poincare's nonintegrability, Sundman's 1912 series and regularized time, modern differential Galois obstructions, Taylor integrators, B-series and elementary differentials, complex-time singularities, and central configurations. Record exact bibliographic details, links, theorem statements and distinctions from the project. No unverified bibliographic citations are asserted here.

See literature-audit.md for completed first pass and open priority checks. See formal-scope-audit.md for M20 statement boundaries.

M21 update: general rank methodology, specialized power-series observability, and second-order tree pruning have established precedents. K11 remains an application-specific candidate theorem; no novelty assertion. See contribution-assessment.md.

M22 update: consolidated K09/K11 manuscript and draft local reconstruction corollary in sharp-scalar-order-manuscript.md; exact independent verifier rerun matched stored output. No new independent analytic or priority review. See synthesis.md.

M23 final disposition: initial campaign closed, L2 attained and local L3 established as a draft analytic bound, full L3 partial, L4/L5 not attained. No general closed form or novelty claim. See final-assessment.md.
