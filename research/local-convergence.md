# M08: Explicit local complex-time convergence bound

Assume positive masses, G>0, real collision-free initial positions p_i and real velocities v_i. Use the Hermitian Euclidean norm on complex vectors for estimates, but the bilinear dot product for analytic force. Let delta=min pair initial distance, V=max initial speed, M=sum masses, rho=delta/8, A=5GM/delta², L=100GM/delta³.

Set T=min(rho/(2V), sqrt(rho/A), 1/sqrt(L)), interpreting the first term as infinity for V=0. Claim: the position Taylor series has radius at least T.

Proof: on the closed position polydomain max_i ||r_i-p_i||<=rho, each pair d=d0+h satisfies ||h||<=2rho<=||d0||/4. Hence |d dot d-q0|<= (9/16)q0, q0=||d0||². The analytic inverse powers on this disk use the branch positive at q0; |q|>=(7/16)q0 and ||d||<=(5/4)||d0||. Consequently ||f(d)||<= (5/4)(16/7)^(3/2)/||d0||² <5/delta². The directional derivative Df[h]=h q^(-3/2)-3d(d dot h)q^(-5/2) has operator norm at most [(16/7)^(3/2)+3(5/4)^2(16/7)^(5/2)]/delta³ < 50/delta³. The polydomain is convex, so integrating the derivative along a segment, and accounting for the factor two in relative displacements, bounds the body acceleration Lipschitz constant by L in max-body norm. Its norm is bounded by A.

Take the complete Banach space of vector functions continuous on |t|<=T and holomorphic inside, with sup max-body norm. Restrict to the closed ball around constant p of radius rho. The integral map Phi(r)(t)=p+tv+t² integral_0^1 (1-s) acceleration(r(st)) ds preserves holomorphy, maps the ball into itself since TV+T²A/2<=rho, and has contraction constant T²L/2<=1/2. Banach fixed point gives a holomorphic solution in the disk, continuous on its closure; differentiating the integral equation gives the original ODE and initial conditions. Local uniqueness identifies its Taylor coefficients with the recurrence. Hence R>=T. The bound is sufficient, not sharp.

Cauchy estimates applied to r_i-p_i on circles of radius approaching T give ||a[i,n]||<=rho/T^n for n>=1 (vector integral and norm). For |t|<T, truncation after N>=0 has error <=rho (|t|/T)^(N+1)/(1-|t|/T). This bounds exact Taylor truncation only, not floating point coefficient error.

On the asymmetric fixture from low-order.md: delta=3.0380915061926625, V=0.5477225575051661, rho=0.3797614382740828, A=1.6305525460455037, L=10.734058159353552, T=0.30522354207760516 (floating-point evaluation, not interval-certified). Proof written, independent review and literature comparison pending. No global analytic continuation or novelty claim.
