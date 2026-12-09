# C01: Local Taylor coefficients

Status: baseline derivation, standard power-series method; not asserted novel. Independent review and implementation tests pending.

Let r_i(t)=sum_{n>=0} a[i,n] t^n in R^3, with a[i,0]=initial position, a[i,1]=initial velocity. For each pair i<j define d=r_j-r_i=sum d_n t^n, q=d dot d=sum q_n t^n, s=q^(-3/2)=sum s_n t^n. Initially q_0>0, so there is a unique analytic branch near t=0 matching the positive real value.

## Explicit recurrence

q_n = sum_{k=0}^n d_k dot d_{n-k}.

s_0=q_0^(-3/2). From q s' = -3/2 q' s, equating coefficients gives for n>=1:

s_n = [sum_{k=1}^n (-n-k/2) q_k s_{n-k}] / (n q_0).

Define f_n=sum_{k=0}^n d_k s_{n-k}. Add G m_j f_n to acceleration coefficient of i and subtract G m_i f_n from j. Then

a[i,n+2] = acceleration[i,n]/((n+1)(n+2)).

This is triangular: step n needs only known a up to n. All expressions use ordinary Taylor coefficients, not raw derivatives.

## Direct finite expression for the inverse-distance factor

Write u(t)=(q(t)-q_0)/q_0. The binomial expansion yields

s_n = q_0^(-3/2) sum_{ell=0}^n binom(-3/2,ell) q_0^(-ell)
       * sum_{k_1+...+k_ell=n, k_i>=1} product_{i=1}^ell q_{k_i}.

The empty composition contributes only for n=0. Equivalently group by multiplicities b_j with sum j b_j=n and ell=sum b_j; replace the inner product by ell!/product b_j! times product q_j^b_j. This eliminates recursion for s given q; it does **not** yet eliminate recursion for the coupled trajectory coefficients a.

## Low-order checks

For pair displacement d and relative velocity w at t=0, q_0=d dot d; force factor f_0=d/q_0^(3/2).
f_1=w/q_0^(3/2)-3 d(d dot w)/q_0^(5/2).
Thus a_2=acceleration/2 and a_3=jerk/6. Pairwise antisymmetry implies sum_i m_i a[i,n]=0 for n>=2.

## M04 target

For the first-order vector field F on phase space, a general local coefficient can be expressed using repeated Lie differentiation or elementary differentials indexed by rooted trees. Establish a finite sum with explicit tree weights and derivatives, then eliminate derivative placeholders for this gravitational vector field using partitions and pair labels. Compare with established B-series and multivariate Faà di Bruno methods before claiming novelty. Quantify complexity and test against the recurrence.

Analyticity here follows locally from the analytic ODE theorem away from q_0=0. No global convergence or explicit radius follows merely from formal coefficient manipulation.
