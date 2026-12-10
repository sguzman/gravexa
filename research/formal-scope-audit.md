# M20: Formal scope and assumptions audit

## Evidence

Hosted Formal mathematics run 48451283716 at ab67ebda8c51888b53b129db70e973a09c3c6a71 passed Lake build (9051 jobs), bundled leanchecker, source placeholder check and explicit axiom-report checks. Research QA run 48451283446 succeeded. Recounted theorem declarations and matched all 24 named principal axiom reports to the hosted logs. 36 theorem declarations across three modules: 7 algebraic, 24 certificate (12 right-inverse, 12 determinant), 5 calculus. The 24 principal results are distinct from the 12 supporting inverse equalities. Source scan found no forbidden proof placeholders, custom axioms or native computation tactic in the three modules. Standard allowed axioms only per principal report. Right-inverse equalities are dependencies of the audited determinant proofs. This is a scope self-audit, not independent human peer review.

## Statement audit

| Group | Precise scope | Missing implication |
|---|---|---|
| pair_force_cancel, three_body_force_cancel | Arbitrary commutative ring, scalar forces with signed pair factors | Integrating acceleration and connecting to all trajectory Taylor coefficients |
| lift_constraint_factor, lift_constraint_zero | Ring identity and zero derivative expression under u²q=1 | ODE uniqueness/invariance for actual solutions |
| edge_acceleration_consistency | Signed scalar edge-force identity, no distance assumption | Full vector rank and trajectory consistency |
| homothetic_bracket_step, kickCoeff_ne_zero | Formal power derivative algebra, nonzero recursive real coefficient for lambda>0 | Lie bracket restriction, central configuration existence, linear independence as actual functions |
| twelve right-inverse equalities and determinant nonvanishing | Fixed literal matrices in ZMod 1000003 and 1000033 | Identification with real analytic jet Jacobians and rational specialization |
| dual_product_rule, lifted_force_derivative | Scalar HasDerivAt assumptions, ordinary derivatives | Mixed time/initial-condition derivatives and arbitrary-order coefficient recurrence |
| inverse_distance_tangent | Scalar ring equation over reals under constraint and tangent equation | Existence and differentiability of the positive inverse-distance branch |
| inverse_distance_derivative | Actual scalar derivative given differentiability and globally identical constraint | Local branch version; use along initial-state lines in neighborhood |
| lifted_constraint_derivative | Actual scalar derivative of constraint given prescribed u',q' | Invariance on a time interval from initial value |

## Analytical theorem review (not machine proof)

The lower-bound chain for K11 is: local analytic dynamics -> triangular recurrence -> differentiate coefficients in twelve initial coordinates -> rational evaluation at integer distances -> modular reduction with denominators prime to p -> nonzero rational minor -> submersion -> open jet image -> polynomial vanishing impossible below asserted order. Two independent exact recurrence implementations compare 1440 entries and 12 determinants. The exact handoff checks 1212 selected entries and 1212 inverse-product entries. Lean verifies nonzero literal minors and scalar differentiation support. The remaining chain is mathematical argument, not a Lean theorem. In particular the modular nonzero test does not require a formal primality result to show det != 0 in ZMod, but the rational specialization argument requires invertibility of each denominator; that is covered by the computational derivation and not formally linked.

Upper-bound chain: relative state reduction -> rotational invariant field/Gram field -> algebraic inverse distances -> field closed under Lie derivative -> transcendence degree <=11/9 -> algebraic dependence -> extend over collision-free real domain by analytic identity theorem. None of these field or analytic steps is currently formalized. Fixed mass tuples and genericity must remain separate: explicit certificates for (1,2,3) and (1,1,1), and a nonzero polynomial in masses at a fixed rational state imply a proper exceptional locus, not all positive masses. G scaling transfers the claim. The relation is universal over initial conditions with real constant coefficients allowed to depend on G and masses, and autonomous; no claim about trajectory-specific order, nonautonomous equations, finite closed form or sufficient ODE.

The nonclosure argument is likewise a draft analytical theorem for specific drift/kick vector fields, not a universal obstruction. The Lean homothetic lemmas are only the algebraic induction step. No independent analytical review has taken place. Prior-art and novelty remain open.

## Gate disposition

M18–M20 initial bounded formalization tranche complete: selected identities and finite certificates verified; statement/assumption audit recorded. Do not represent this as full formalization of K09/K11 or the Lie nonclosure theorem. Full arbitrary-order jet provenance, local derivative generalization and invariant-field/submersion proofs are identified follow-up work, not a blocker for C08. No additional theorem claims introduced. Next M21/M22/M23: literature comparison, consolidated paper-quality research report and closed-form ladder assessment. Reproduction: lake build; lake env lean Gravexa/Algebra.lean; lake env lean Gravexa/JetCertificates.lean; lake env lean Gravexa/LiftDerivatives.lean; node scripts/reproduce.mjs; node scripts/verify-lean-certificate-handoff.mjs; bash scripts/check.sh. The pinned Nix shell itself has not been realized in CI.
