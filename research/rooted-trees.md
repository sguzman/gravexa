# M04: Explicit finite coefficient formula

Let X=(r,v) and F(X)=(v,A(r)). For n>=1 let T range over all parent maps p(k) in {1,...,k-1} for k=2,...,n. Root is 1. For each vertex choose a phase-space coordinate c(k) in {1,...,18}, fixing c(1)=a. Write C(k) for children. Then

A[n,a] = (1/n!) sum_p sum_{c(2),...,c(n)} product_{k=1}^n [ (product_{j in C(k)} partial_{c(j)}) F_{c(k)} ](X0).

Empty derivatives mean F itself. This is a finite sum and product of initial-data functions, without earlier trajectory coefficients or recursively defined weights. For n=0 use X0. Position coefficients are the first nine coordinates.

Proof: n=1 is the ODE. Differentiating the product of vertex factors along F attaches a new leaf labelled n+1 to exactly one existing vertex, with its summed coordinate supplied by F. Every increasing parent map on n+1 vertices is uniquely obtained by removing its largest label. Induction gives the nth time derivative; dividing by n! gives the ordinary Taylor coefficient. This is an increasing-tree version of standard elementary differential calculus, not a novelty claim.

## Explicit gravity derivatives

For a directed pair, d=r_j-r_i, q=d dot d>0. For a collection of directions h_l in relative-position space, define S(I) as the derivative of q^(-3/2) along directions indexed by I. It is the finite sum over partitions P of I into blocks of size one or two:
S(I)=sum_P (-3/2) falling_factorial |P| * q^(-3/2-|P|) * product_{B in P} Q(B),
where Q({l})=2d dot h_l and Q({l,k})=2h_l dot h_k. Empty partition gives q^(-3/2). The falling factorial of x of length k is product_{j=0}^{k-1}(x-j).

Reason: multivariate chain rule for scalar q; its derivatives above second order vanish. The product rule then gives
D_I[d q^(-3/2)]=d S(I)+sum_{l in I} h_l S(I minus {l}).
For a phase-space direction use h_l equal to its j position block minus its i position block. Sum over j != i with weights G m_j. The velocity component of F has only zeroth and first derivatives (v and projection onto the velocity block). This replaces every derivative placeholder in the coordinate formula with explicit initial-data operations.

## Executed check
Independent increasing-tree enumeration with directional contractions compared against the original scalar-series recurrence on the asymmetric fixture in low-order.md. Degrees 1 through 7: counts 1,1,2,6,24,120,720; maximum position coefficient differences 0,0,0,4.336808689942018e-19,5.421010862427522e-19,1.2197274440461925e-19,6.776263578034403e-20. JavaScript check, not Rust execution. Reproduction script to be persisted in next iteration.

## Limitations and next
There are (n-1)! increasing trees; naive coordinate expansion has 18^(n-1) assignments per tree. This is coefficient-level closed form (L2), not a finite special-function representation of the trajectory. It gives no global convergence or evaluation advantage. M05 should collapse isomorphic trees using multiplicity, exploit linear velocity blocks and gravitational pair sparsity, and benchmark growth. Literature audit and independent proof review remain pending.
