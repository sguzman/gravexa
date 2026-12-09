# M12: Sharp uniform differential-order bounds

## Result (draft, computational certificates)
For G=1 and masses (1,2,3) or (1,1,1), the minimum order of a nonzero autonomous polynomial equation with coefficients independent of initial conditions holding for every local collision-free trajectory is exactly 11 for f=(r2-r1)_x, and exactly 9 for q=|r2-r1|². The same conclusion holds for generic positive mass tuples (outside a proper real algebraic exceptional set), not yet for every positive tuple. Rotation and relabeling transfer the assertion to other fixed nonzero projections and corresponding relabeled mass cases. For a single trajectory, or coefficients depending on its integrals or initial conditions, these lower bounds do not apply.

## Proof of lower bounds
Use initial relative state coordinates r1=v1=0, r2,r3,v2,v3 independent in R^12; Newton's law subsequently evolves all bodies. The analytic jet maps J_f=(f,f',...,f^(10)) and J_q=(q,q',...,q^(8)) have Jacobians of sizes 11x12 and 9x12. A nonzero maximal minor at any collision-free real state implies the corresponding jet image contains an open set by the submersion theorem. No nonzero polynomial in those jets can vanish on that open set. Thus no universal autonomous relation of order <=10 or <=8, respectively, at any polynomial degree. Combine with the invariant-field upper bounds in differential-algebra.md.

At rational states with integer initial distances, the coefficients and their first derivatives with respect to all 12 real initial coordinates are rational: differentiate the analytic Taylor recurrence and initialize the derivative of the positive inverse-cube branch as ds0=-(3/2)s0*dq0/q0. All denominators are invertible modulo either prime, as recurrence divisors are integer distances and small positive integers. Compute in the dual-number algebra F_p[epsilon_1,...,epsilon_12]/(all epsilon_i epsilon_j), using exact product and reciprocal rules. Multiplying degree-n Taylor coefficients by n! yields the time derivatives and their Jacobian rows. Nonzero minor modulo a prime certifies the rational minor is nonzero. Binary64 stores every integer operation exactly here because all products are below 2^53; arithmetic is reduced modulo the prime after each product. Trial division verifies primes. Full matrices, pivot columns and determinants are persisted.

## Executed results
Fixture T: positions (0,0,0),(3,0,0),(0,4,0), relative velocities (0,0,0),(-2,1,-1),(-1,-1,1), distances 3,4,5. Fixture U: positions (0,0,0),(5,0,0),(0,12,0), velocities (0,0,0),(1,2,3),(-2,1,1), distances 5,12,13. Both evaluated for unequal masses; T also for equal masses. All six prime/fixture runs have coordinate rank 11 and squared-distance rank 9. Adding the next derivative preserves these ranks at the tested states, consistent with upper bounds.

| Prime | Fixture | coordinate minor | squared-distance minor |
|---|---|---:|---:|
|1000003|T unequal|898894|160709|
|1000003|T equal|886440|243570|
|1000003|U unequal|728678|844776|
|1000033|T unequal|233652|259449|
|1000033|T equal|108380|964370|
|1000033|U unequal|227649|602544|

Coordinate minor columns 0..10; distance columns 0,1,2,3,4,5,6,7,9, zero-based. Reproduce with node scripts/jet-rank.mjs. Data research/jet-rank.json. Executed in JS runtime, independent derivative implementation and formal proof verification pending.

## Generic parameters
At fixed rational state T and G=1 the Taylor recurrence uses only additions, multiplications by mass parameters and rational denominators independent of masses. Its initial-data derivatives therefore have polynomial dependence on masses, with rational coefficients. The product of the two selected minors is a nonzero polynomial because it is nonzero at (1,2,3). Off its zero set both lower bounds hold; upper bounds already hold for all positive masses. Any G>0 is equivalent to G=1 by rescaling time by sqrt(G) and the initial velocities inversely for the transformed trajectory; nonzero derivative scaling preserves polynomial order and universality. This proves generic sharpness, not absence of exceptional mass tuples. Uniform scaling of all masses is likewise absorbed in time rescaling.

## Prior art
A targeted web search identified Alain Albouy's Mutual Distances in Celestial Mechanics (https://perso.imcce.fr/alain-albouy/Albouy_Nankai09_2004.pdf), whose indexed excerpt discusses the four-vector Gram matrix and relations among Lagrange's ten variables. This confirms the relevance of classical mutual-distance reductions, but the full text and any scalar minimal-order results have not been audited. No priority or novelty claim. The Scholarpedia follow-up could not be opened. Next independently verify dual differentiation and maximal minors, compare prior art, and investigate explicit elimination or a bounded constructive representation before closing M12; avoid unbounded symbolic expansion. M13 operator algebra remains next campaign.
