# M09: Exact finite-radius homothetic collapse control

For G=1 and three unit masses take p1=(1,0,0), p2=(-1/2,sqrt(3)/2,0), p3=(-1/2,-sqrt(3)/2,0). Their center of mass is zero, separation sqrt(3), and acceleration at p is -k p with k=1/sqrt(3). A homothetic orbit r_i(t)=s(t)p_i solves s''=-k/s² on the positive real branch. Let tc=sqrt(2/(9k)), s(t)=(1-t/tc)^(2/3), and v_i=-2p_i/(3tc). Substitution gives s''=-2/(9tc²)s^(-2)=-k/s². The complex branch analytic at zero extends to the disk |t|<tc and has a nonremovable branch point at tc (the first derivative diverges along the real axis). Hence the Taylor radius is exactly tc, with exponent 2/3. This is an established central-configuration collapse, not a new solution.

The scalar coefficients c_n=(-1)^n binom(2/3,n) tc^(-n) satisfy c_0=1, c_n/c_(n-1)=(n-1-2/3)/(n tc). For n>=2 define r_n=c_n/c_(n-1). The Domb-Sykes plot of r_n against 1/n is exactly linear here: intercept I=1/tc, slope -(1+2/3)/tc. Using adjacent ratios n>=3, I=n r_n-(n-1)r_(n-1), radius estimate 1/I, exponent estimate n(1-r_n/I)-1. In general this is a heuristic for a dominant algebraic singularity, and adjacent differences amplify floating-point errors. Multiple equimodular singularities, analytic backgrounds and cancellations can invalidate it. Root estimates |c_n|^(-1/n) approach tc slowly.

## Executed evidence

JavaScript full body recurrence versus scalar binomial coefficients through degree 80: maximum absolute component error normalized by |c_n| = 4.4632524194121416e-14. Exact tc=0.6204032394013996 (floating-point evaluation).

n | root radius | reciprocal ratio | fitted radius | fitted exponent
5 | 1.3677097891456387 | 0.9306048591020998 | 0.6204032394014001 | 0.6666666666666652
10 | 1.0404826662682722 | 0.7444838872816797 | 0.6204032394014038 | 0.6666666666666119
20 | 0.8524731750269441 | 0.6768035338924362 | 0.6204032394014011 | 0.6666666666666274
40 | 0.7488168806743497 | 0.6473772932884173 | 0.6204032394014407 | 0.6666666666641428
80 | 0.6915674695549237 | 0.6336033083248341 | 0.6204032394013506 | 0.6666666666729224

Rust reproduction tests persisted; not compiled. Next: asymmetric fixture and multi-singularity controls, compare windowed fits and stability; no generic singularity proof from fits.
