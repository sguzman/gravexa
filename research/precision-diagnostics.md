# M15: High-precision singularity and rational-approximation diagnostics

## Method
Use BigInt fixed-point arithmetic with 50 and 80 decimal fractional digits, integer square root and truncating products/divisions. In the original coefficient recurrence introduce z=t/3 (scale initial velocities by 3 and gravitational constant by 9) to prevent loss of small high-order coefficients. Compute baseline coefficients through degree 240, held-out fixtures through 24. Evaluate the conjugate-pair model from M09 using the normalized coefficients and binary64 least-squares regression with 20-row windows and assumed exponent 2/3; the high-precision computation is of the input coefficients, not the regression itself. The scaling and row weights differ slightly from earlier reported fits.

## Results
Both precision settings yield identical displayed regression outputs. At degree 240 the two coordinates give R=2.7133999869830796, 2.71382832011583; angles=2.9970998471201664, 2.9966296391214517. Candidate real parts -2.6851238199785183, -2.685363651491218; imaginary magnitudes .39070392977771057, .3920283284565819. Estimated R continues to decrease with order. This supports robustness to arithmetic precision, not the existence, location, dominance, or exponent of a singularity. No complex-time continuation performed.

Recompute the eight previously detected Padé denominator sign-change brackets using the rescaled coefficients and fixed-point partial-pivot elimination, bisect each bracket and evaluate numerator and physical-time residue 3P/Q_z'. All eight roots persisted at both precisions, with nonzero numerator and nonzero derivative as evaluated in fixed point. Approximate results:
fixture | order | coordinate index | root t | absolute residue
baseline | 4 | 7 | 2.335942074480353 | 7.671394e-5
baseline | 8 | 1 | 3.116290033655820 | 4.104781e-7
baseline | 12 | 6 | 2.691812847317311 | 6.921487e-12
A | 10 | 0 | 4.731037439494300 | 3.851211e-8
A | 10 | 2 | 5.066244064039023 | 6.017409e-8
A | 10 | 4 | .366368130499953 | 1.368550e-28
B | 8 | 4 | 1.513531752031762 | 3.835307e-16
B | 12 | 3 | 3.419654551657467 | 1.630708e-14

Numerical evidence of near cancellation rather than exact cancellation, especially very small residues. No rigorous enclosure or interval certification, no exhaustive pole isolation; the computed Padé polynomial is itself approximate. Reproduce with node scripts/precision-diagnostics.mjs; data research/precision-diagnostics.json. Core executed in JS runtime.

## Independent integrator: exact collapse validation
Use the M15 modified-midpoint extrapolation method at 70 fractional digits for unit circumradius equilateral positions, unit masses, G=2sqrt(3)/9, inward initial velocities -2p_i/3. Exact position scale (1-t)^(2/3), velocity scale -(2/3)(1-t)^(-1/3), evaluated via integer cube root at working precision. Collision at t=1. Maximum absolute phase-coordinate discrepancy:
t | 24 macrosteps | 48 | 96
.5 | 8.861585e-43 | 9.802853e-49 | 9.970740e-55
.9 | 2.643802e-24 | 2.102408e-30 | 1.019712e-35
.99 | 1.305967e-8 | 5.573309e-12 | 3.314535e-16
Near collapse fixed step accuracy deteriorates sharply; the order-20 asymptotic regime is not reached at these step sizes for t=.99. Adaptive step or regularization is necessary for efficient near-collision accuracy; not a uniform error guarantee. Reproduce node scripts/collapse-precision.mjs; data research/collapse-precision.json. Core executed in JS runtime.

Next: M16 exact Euler and Lagrange families plus approximate figure-eight, then M17 reproducibility. M09 complex continuation and interval certification remain research follow-ups; no general closed form or novelty claim.
