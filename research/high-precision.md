# M15: Independent high-precision reference integrator

## Implementation
Use arbitrary-size BigInt decimal fixed-point arithmetic at 50 and 70 fractional decimal digits. Multiplication and division truncate toward zero; square roots are computed by integer Newton iteration with flooring. No claim of exact rational evolution, directed rounding, interval enclosure, or certified integration error. Initial asymmetric data are exact decimal rationals. Modified midpoint with endpoint smoothing on 2,4,...,20 substeps and Richardson extrapolation in inverse squared substep counts gives nominal order 20 on smooth collision-free intervals. Each macrostep starts from the preceding accepted state. Independent of the original Taylor coefficient recurrence and its Padé resummation. Uniform macrosteps only, no adaptive error controller.

## Executed validation
Exact circular equilateral solution, masses 1, G=sqrt(3), unit circumradius and unit angular frequency. Initial positions/velocities and the reference sine/cosine at time 1 evaluated at working precision, not exact real arithmetic. Maximum phase-coordinate discrepancies at 70 fractional digits:
- 4 macrosteps: 3.498220158295434576e-28
- 8: 3.148465863599298254e-34
- 16: 2.958819168337002909e-40
The observed refinement factors are consistent with nominal order 20. The 50-digit run agrees to the expected truncation level; the final circular error is much larger than the arithmetic unit.

Asymmetric fixture (previous reports), time 6, 70 digits, 10 extrapolation levels:
- 24 macrosteps: maximum absolute invariant-component residual 2.668898033322470935e-34.
- 48: maximum phase-coordinate difference vs 24 = 4.457273529342428709e-33; invariant residual 2.671237028278110541e-40.
- 96: difference vs 48 = 4.633181572440619654e-39; invariant residual 2.582052479044860352e-46.
Invariants include energy, three angular momentum components, and three linear momentum components. These absolute residuals are not state error bounds. The 50- and 70-digit final states agree far beyond the last step-refinement discrepancy, providing a precision sensitivity check; decimal strings for all 18 coordinates at both precisions are persisted, not all digits are claimed accurate.

Reproduce: node scripts/high-precision.mjs. The exact source core was executed in the JS runtime; Node CLI wrapper is not separately run. Full data research/high-precision.json. No external runtime dependencies other than an existing JavaScript engine with BigInt; this is an experiment, not a change to the project's Rust implementation policy.

## Next
Validate the reference against the homothetic collapse control at points before collision, add larger/refined asymmetric comparisons and a higher-precision coefficient recurrence to revisit M09 candidate singularities and M11 denominator cancellation. Complex-time singularity locations cannot be confirmed by this real-time integration alone. No claim of certified accuracy, closed form or novelty. Compiled Rust QA and full literature audit remain pending.
