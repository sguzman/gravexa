# M03: Independent low-order checks

For a directed pair, let d=r_j-r_i, w=v_j-v_i, b=A_j-A_i, q=d·d, u=d·w, z=w·w+d·b, with A the initial acceleration. Direct differentiation of f=d q^(-3/2) gives:

- f = d q^(-3/2)
- f' = w q^(-3/2) - 3d u q^(-5/2)
- f'' = b q^(-3/2) - 6w u q^(-5/2) - 3d z q^(-5/2) + 15d u² q^(-7/2)

Thus a[i,2], a[i,3], a[i,4] are the mass-weighted directed pair sums of these expressions multiplied by G/2, G/6, G/24 respectively. The derivative follows from q'=2u and u'=z. These formulas use initial data alone, after substituting A from Newton's law.

## Executed independent check

A JavaScript numerical transcription of the recurrence was compared against direct differentiation on G=0.7, m=(1.2,2.3,0.8), p=((1,2,-1),(-2,0.4,0.7),(0.3,-1.1,2)), v=((0.3,-0.2,0.1),(-0.1,0.4,-0.3),(0.2,0.1,0.5)).

Maximum absolute coordinate differences by degree 2,3,4: 1.3877787807814457e-17, 3.469446951953614e-18, 8.673617379884035e-19. Maximum absolute mass-weighted coefficient residual over degrees 2–12: 6.938893903907228e-18. All below 1e-14. This validates the formula numerically on one fixture, not the compiled Rust code.

The same fixture is persisted in tests/low_order.rs, alongside a near-two-body circular limit test. Run nix develop --command bash scripts/check.sh. Rust/Nix execution unavailable in the current sandbox; tests are not claimed passing. The positive third mass is 1e-10, so that benchmark is approximate rather than an exact two-body solution.
