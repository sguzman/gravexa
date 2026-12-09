# M11: Resummation controls beyond the collapse baseline

Equal input budget: 17 Taylor coefficients, degree 16 polynomial or [8/8] Padé. Executed JS binary64 partial-pivot elimination as in pade-collapse.md.

For collapse f(x)=(1-x)^(2/3), use the known cut [1,infinity) and conformal variable w=(1-sqrt(1-x))/(1+sqrt(1-x)), inverse x=4w/(1+w)^2. Compose the truncated original series with the inverse map using formal convolution through degree 16, then evaluate at w. This is oracle-informed (known exact branch location), not an equal-information comparison with Padé; only coefficient budgets are equal.

x | Taylor absolute error | Padé | conformal Taylor
.5 | 3.208462617809715e-8 | 1.0691447727140257e-13 | 5.974110095507967e-13
.8 | .0001943568305794452 | 4.790834651213771e-8 | 4.094540546617509e-7
.95 | .008356483429651673 | .000108917532722963 | .0019292560583327178
.99 | .030304659516982843 | .003129975247981101 | .13047922624214098
.999 | .050244741660795844 | .012754501634450483 | 1.2640475406566765

Padé wins all five; conformal Taylor is worse than ordinary Taylor near the endpoint at this budget. The map moves the branch to w=1 but also introduces a singularity at w=-1 (x=infinity), where f composed with the inverse map behaves like (1+w)^(-4/3). Thus a map that enlarges the analytic domain need not improve finite-order approximation.

Circular entire control cos(x): x=.5 both round to zero error; x=2 Taylor 4.051764479484632e-11, Padé 3.210509635920289e-11; x=4 Taylor .000010296711769552935, Padé .000005212567603884999; x=8 Taylor 2.398544699509355, Padé .20597017208406504.

Synthetic conjugate branch control H(x)=2 Re[(1-exp(i*pi/3)x)^(2/3)] with principal branch along the positive real axis, initial Taylor radius 1. Results:
x | Taylor | Padé
.5 | 3.371524992523689e-8 | 2.2125568044373267e-10
.9 | .0008125699983456691 | .000005087167361361722
1.1 | .02309020454230737 | .00009949376962281598
1.5 | 3.574775767786777 | .004575391436038023
2 | 342.86669721462636 | .0626596677048672
3 | 195403.89162263888 | .6051344017251021

Padé remains usable at some sampled points outside the original disk but deteriorates at large x. No denominator zero at sampled points; no interval pole guarantee. This is a synthetic control rather than a gravitational trajectory. No certified numerical accuracy or generic closed form. Next: independent real-time integration and recentered Taylor continuation on asymmetric fixture; compare Padé with those references and quantify step refinement. Rust reproduction tests below are uncompiled.
