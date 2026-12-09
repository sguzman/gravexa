# M16: Elliptic central configurations and approximate figure-eight

## Exact elliptic controls
For a planar central configuration p_i in center-of-mass coordinates satisfying a_i(p)=-p_i, identify the plane with C. Set eccentricity e=2/5, beta=sqrt(1-e²), complex multiplier z(E)=cos(E)-e+i beta sin(E), and physical time t=E-e sin(E). Then |z|=1-e cos(E)>0, dt/dE=|z|, and z''(t)=-z/|z|³ by differentiation. Gravity is rotation equivariant and scales as inverse distance squared, so r_i=z p_i solves the original equations; v_i=z' p_i. Initial conditions E=0: z=1-e, z'=i beta/(1-e).

Euler equal masses: p=(-1,0,1) on the x-axis, G=4/5, outer acceleration magnitude (1+1/4)G=1 and central acceleration zero. Lagrange unequal masses (1,2,3): raw unit circumradius equilateral vertices (1,0),(-1/2,sqrt(3)/2),(-1/2,-sqrt(3)/2), subtract mass-weighted center of mass. Pair distance sqrt(3), a_i=-GM p_i/(sqrt(3))³, so G=sqrt(3)/2 gives normalized central-configuration coefficient 1. Both exact families are classical, not novel. See A. Kol, Natural dynamical reduction of the three-body problem, https://pmc.ncbi.nlm.nih.gov/articles/PMC10184114/ (classical central configuration context); exact formulas above derived directly.

Executed 70-fractional-digit BigInt fixed-point nominal order-20 midpoint extrapolation, same reference integrator as M15, target eccentric anomaly E=1 with t=1-(2/5)sin(1). Reference sin/cos evaluated by factorial series, sqrt by integer square root at working precision. Maximum phase-coordinate absolute discrepancy:
steps | Euler | Lagrange
8 | 4.291212e-29 | 5.494030e-29
16 | 3.182544e-35 | 4.160202e-35
32 | 2.687067e-41 | 3.558000e-41
Final maximum invariant residuals 3.900850e-41 and 1.072734e-40. Empirical not certified. Symmetry and central-configuration normalization explicitly tested by agreement with full Newtonian integrator.

## Approximate figure-eight
Primary investigator source Richard Montgomery's UCSC page https://people.ucsc.edu/~rmont/NbdyB.html (accessed in this iteration): initial conditions credited to Carles Simo. Positions r1=(-.97000436,.24308753), r2=-r1, r3=0; v3=(.93240737,.86473146), v1=v2=-v3/2, masses and G all 1. Period T=6.32591398 from Chenciner & Montgomery, A remarkable periodic solution of the three-body problem in the case of equal masses, Annals of Mathematics 152 (2000), 881-901, figure 1 (rounded values). These decimals are not claimed to be exact periodic initial conditions. Paper establishes existence of the exact equal-mass choreography, not exact periodicity of the rounded decimal data. Moore found this numerically earlier (1993), as Montgomery notes.

Execute 48,96,192 macrosteps at 70 digits to T. Maximum absolute phase-coordinate closure discrepancy ~3.896392e-8 at all three refinements; 48->96 state difference 6.061647e-22, 96->192 difference 9.568658e-29. Final maximum absolute invariant residual 8.786896e-36. At T/3 using 96 macrosteps the cyclic permutation with shift 2 gives discrepancy 1.649123424015982e-8; shift 1 gives 1.9400087236082553. This is consistent with rounded initial conditions and period; no rigorous periodic-orbit enclosure, shooting refinement, or existence proof for these exact decimal initial values. Do not conflate closure defect with integration error.

Reproduce: node scripts/exact-families.mjs. Identical source core executed in JS runtime; standalone Node wrapper not separately executed. Full precision data research/exact-families.json. M16 initial investigation complete. Next M17: reproducibility, compiled Rust checks, formatting and Nix lock; audit actual tool availability. M01 literature review remains outstanding; later Lean campaign gated on stable results.
