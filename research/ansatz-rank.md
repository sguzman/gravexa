# M12: Exact bounded exclusions by modular rank

## Hypotheses and method
Use G=1, masses (1,2,3), and initial positions/velocities in scripts/ansatz-rank.mjs. Triangle positions (0,0,0),(3,0,0),(0,4,0), velocities (1,0,1),(-1,1,0),(0,-1,2); collinear positions (0,0,0),(2,0,0),(5,0,0), velocities (0,1,2),(1,-1,0),(-1,2,1). All initial distances are positive integers, so all ordinary Taylor coefficients are rational by the recurrence. Observable f(t)=r2_x(t)-r1_x(t). Only this component is tested. Compute through degree 90 in F_p for p=1000003 and 1000033, both verified prime by trial division. Denominators in the recurrence are products of initial distances and positive integers through degree 90, none divisible by either prime. Initialize inverse-distance-cubed with the positive-real rational branch 1/distance^3. All finite-field products and accumulation sums remain below 2^53, so JS integer arithmetic is exact.

Construct homogeneous rational linear systems (then reduce mod p):
- ratio: sum_{j=0}^1 sum_{k=0}^6 b_jk n^k a_(n+j)=0 for n=0..89; 14 columns. Excludes rational ratios with numerator and denominator degrees <=6 satisfying the relation from n=0; does not exclude an eventual recurrence starting later.
- linear ODE: sum_{j=0}^R sum_{k=0}^D b_jk t^k f^(j)=0; use Taylor rows n=0..90-R, entries 0 if n<k and otherwise a_(n-k+j)*(n-k+1)...(n-k+j). (R,D)=(4,6),(6,8), 35 and 63 columns.
- algebraic: sum_{j=0}^4 sum_{k=0}^5 b_jk t^k f^j=0; rows n=0..90, 30 columns.

Full column rank over either prime implies a maximal minor has nonzero reduction and hence is a nonzero rational determinant. Thus the rational matrix also has full column rank over C; no complex coefficients can yield a nonzero relation of that bounded form. A finite coefficient prefix is sufficient for exclusion, not for establishing an identity when rank is deficient. Larger orders/degrees, sums/compositions of special functions, and other coordinates are not ruled out. These fixtures disprove a universal bounded ansatz that must apply to every collision-free initial state, but do not establish genericity without additional argument.

## Executed results
Both primes gave identical ranks. Controls f=(1-t)^(2/3) and cos(t) have rational coefficients and known identities.

fixture | ratio /14 | ODE /35 | algebraic /30 | extended ODE /63
collapse | 8 | 11 | 22 | 15
cos | 14 | 14 | 30 | 18
triangle | 14 | 35 | 30 | 63
collinear | 14 | 35 | 30 | 63

Collapse control satisfies 3(n+1)a_(n+1)=(3n-2)a_n, 3(1-t)f'+2f=0, f^3=(1-t)^2. Cos satisfies f''+f=0; its zero odd coefficients make a nonzero first-order polynomial coefficient recurrence from n=0 impossible (each parity forces one polynomial to vanish). The modular rank checks recover expected deficiencies without mistaking all D-finite series for hypergeometric sequences.

Reproduce: node scripts/ansatz-rank.mjs. Full executed data research/ansatz-rank.json. The exact finite-field script was executed in JS runtime; independent implementation/Lean proof of certificates pending. This is not a proof of non-D-finiteness or transcendence of either trajectory. No novelty claim.

## Reference
R. P. Stanley, Differentiably Finite Power Series, European Journal of Combinatorics 1(2), 175–188 (1980), DOI 10.1016/S0195-6698(80)80051-5, https://www.sciencedirect.com/science/article/pii/S0195669880800515. Definition: D-finite iff a nonzero linear ODE with polynomial coefficients exists. This is a focused M12 reference, not completion of M01 literature audit.

## Next
Strengthen modular certificate coverage and persist independent verifier if useful. Explore differential algebra rather than claiming non-D-finiteness: polynomial lift of regularization.md implies every scalar coordinate is differentially algebraic by algebraic dependence of iterated Lie derivatives in finitely many state variables. In Jacobi coordinates with three inverse-distance auxiliaries, the constraints suggest an order bound of 12 rather than 15; derive rigorously using the function field of the reduced phase state. Seek explicit small-order relations in exact controls and meaningful bounded ansätze for generic cases; do not confuse existence of nonlinear differential equations with closed forms.
