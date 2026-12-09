# M09: Conjugate-pair diagnostics

For a model H(t)=C(1-t/z)^alpha+conjugate with z=R exp(i theta), real noninteger alpha, normalize c_n by b_n=(-1)^n binom(alpha,n) and multiply by h^n for positive scale h. The resulting y_n obeys y_n=A y_(n-1)+B y_(n-2), A=2h cos(theta)/R, B=-(h/R)^2. Fit A,B by least squares with each row normalized by Euclidean norm of its three entries. Require B<0 and A²+4B<0 for a conjugate-pair interpretation. Then R=h/sqrt(-B), theta=acos(A/(2sqrt(-B))). This is exact for the model but heuristic for a general series. Normal equations are not robust near degeneracy. Alpha is assumed, not recovered.

Executed JS binary64 checks using 20-row windows ending at 40,80,120. Synthetic control from competing-singularities.md, alpha=2/3,h=1: R within 3e-16 of 1, theta within 1e-15 of pi/3. Deterministic relative perturbation 1e-8 sin(17n) changed estimated radius by at most 6.5e-10 and angle by at most 6.6e-10. This is perturbation sensitivity on the synthetic model only, not arbitrary precision validation of gravity coefficients.

Asymmetric fixture, alpha=2/3,h=2.7:
end | x R | x theta | x normalized RMS | y R | y theta | y normalized RMS
40 | 2.8473254958511096 | 2.9881621870830073 | .0032459124491611346 | 2.903044815227586 | 3.0018411949214774 | .0010101614865526873
80 | 2.759190187689856 | 2.9951774690262547 | .0006016377871033796 | 2.7684197194092506 | 2.9982621279692587 | .00012342187149444304
120 | 2.739608174913835 | 2.995176102325592 | .00035362089675263175 | 2.7375722720771045 | 2.9974701977904896 | .00005138854883638822

Changing alpha to 1/2 gave x radii 2.861376853284143,2.765287522574966,2.7439517225416425 respectively. Candidate z approximately -2.71 +/- 0.40i. Neither singularity existence, location, dominance nor exponent is proved. No independent high precision gravity coefficients available yet. M09 diagnostic phase provisionally complete; next M10 regularization, with high precision and independent continuation confirmation retained as open verification in M09/M15. Reproduction Rust test committed, uncompiled.
