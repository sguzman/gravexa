# M06/M07: Symmetries and coefficient conservation

Let a[i,n] be the ordinary position Taylor coefficients and b[i,n]=(n+1)a[i,n+1] the velocity coefficients. The conserved energy and angular momentum give, for every n>=1,

E_n = (1/2) sum_i m_i sum_{k=0}^n b[i,k] dot b[i,n-k] - G sum_{i<j} m_i m_j c[ij,n] = 0,

L_n = sum_i m_i sum_{k=0}^n a[i,k] cross b[i,n-k] = 0,

where c[ij,n] is the coefficient of q_ij^(-1/2), q_ij=(r_j-r_i) dot (r_j-r_i). For any exponent alpha the recurrence is s_0=q_0^alpha and s_n=sum_{k=1}^n ((alpha+1)k-n)q_k s_{n-k}/(n q_0), derived from q s'=alpha q' s. Energy conservation follows by differentiating kinetic plus potential energy and cancelling pair contributions. Angular momentum conservation follows because the torque of each central pair cancels. Both identities hold locally by analyticity, not just for numerical trajectories. To check through degree N requires position coefficients through N+1.

## Symmetry
For lambda,mu>0, fixed G, set beta=sqrt(lambda^3/mu). If r(t) solves for masses m, then r*(t)=lambda r(t/beta) solves for masses mu*m. Thus a*[i,n]=lambda beta^(-n)a[i,n]. Permuting masses and initial state permutes all coefficients. Orthogonal transformations rotate/reflect each coefficient, and Galilean shifts r*(t)=r(t)+c+ut change only orders 0 and 1. All follow by substitution into Newton's equation and uniqueness; no new conservation law is claimed.

Independent Jacobi coordinates x=r2-r1, y=r3-(m1*r1+m2*r2)/(m1+m2), R=sum m_i r_i/sum m_i give d12=x, d13=y+m2*x/(m1+m2), d23=y-m1*x/(m1+m2). Kinetic energy is (M/2)|R'|²+(m1*m2/(2*(m1+m2)))|x'|²+((m1+m2)*m3/(2*M))|y'|² by direct expansion. R''=0. The reduced potential follows from the three pair distances; detailed reduced implementation remains pending.

## Executed checks
JavaScript recurrence with G=0.7, masses [1.2,2.3,0.8], positions [[1,2,-1],[-2,0.4,0.7],[0.3,-1.1,2]], velocities [[0.3,-0.2,0.1],[-0.1,0.4,-0.3],[0.2,0.1,0.5]]. Position degree 17, invariants degree 16. Maximum absolute energy coefficient residual 2.7755575615628914e-17; angular momentum component residual 4.163336342344337e-17; permutation [2,0,1] discrepancy 0; scaling lambda=2.5,mu=1.7 discrepancy 3.469446951953614e-18 (through degree 17). All below 1e-14. E0=-0.5829587259897184, L0=(-1.52,-1.821,-2.508). These checks are not compiled Rust tests. Persist reproducible executable invariant checks and validate Jacobi reduction next.
