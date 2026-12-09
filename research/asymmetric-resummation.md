# M11: Asymmetric orbit resummation

## Method
Use the asymmetric initial configuration in low-order.md, G=.7, masses [1.2,2.3,.8], positions [[1,2,-1],[-2,.4,.7],[.3,-1.1,2]], velocities [[.3,-.2,.1],[-.1,.4,-.3],[.2,.1,.5]]. All arithmetic binary64 JS. Compare degree-16 Taylor and componentwise [8/8] Padé from the same 17 initial coefficients. Padé denominator solved by partial-pivot Gaussian elimination; no pole-free interval certificate. Reference is independent first-order Newtonian RK4 with uniform steps t/ceil(t/.001), refined against maximum step .002. Recentered Taylor uses degree 12 positions and degree 11 differentiated velocities per step, maximum step .0625, compared against .125. Maximum absolute position-coordinate discrepancy, not velocity or certified global error.

## Executed results
t | RK4 refinement | recentered vs RK4 | recentered refinement | Taylor | Pade | min absolute Q at target
1 | 3.219646771412954e-15 | 3.9968028886505635e-15 | 4.440892098500626e-16 | 7.505569499244302e-10 | 6.217248937900877e-15 | 1.2621796656886872
2 | 7.105427357601002e-15 | 6.217248937900877e-15 | 4.440892098500626e-16 | .00007917192666839767 | 3.847291374370343e-10 | 1.3560318149459976
3 | 7.327471962526033e-15 | 8.43769498715119e-15 | 8.881784197001252e-16 | .06523472542589248 | .000001959381689342621 | .22298440620427828
4 | 6.841749389252527e-15 | 1.509903313490213e-14 | 4.440892098500626e-16 | 7.455905923193029 | .000022461205429147313 | .9781582125613739
6 | 1.1102230246251565e-14 | 2.0872192862952943e-14 | 7.771561172376096e-16 | 5729.842284789303 | .017568876144058887 | .10561937535170096

The two independently formulated integrators agree near binary64 rounding levels at sampled targets, and refinement changes their estimates only slightly. This is empirical, not rigorous accuracy certification or demonstrated convergence order; the steps are small enough that rounding may dominate. Padé beats initial Taylor at every target and is useful beyond the candidate radius from M09, which remains unproved. Recentered Taylor is much more accurate but uses many new coefficient batches; no equal-cost comparison to continuation or RK4 is claimed. One-shot Padé accuracy deteriorates by t=6. A nonzero denominator at target does not rule out poles between targets, and componentwise rational approximants need not preserve invariants.

## Next
Persist executable reference/continuation comparison, examine Padé denominator poles on the full interval and conditioning, and test larger orders/held-out initial configurations. Then evaluate specific special-function ansätze in M12. No general closed form or novelty claim.
