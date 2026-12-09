# M10: Time change and polynomial lifting

## Exact collapse regularization

For the homothetic control in collapse-control.md, use dimensionless parameter s and set t=tc[1-(1-s)^3]. On the physical incoming branch 0<=s<1, r_i(s)=p_i(1-s)^2 and dt/ds=3tc(1-s)^2. Thus the position and time functions become entire polynomials of degrees 2 and 3 respectively. This is equivalent to a Sundman-type change dt/ds=3tc times the homothetic scale. At s=1 the physical collision occurs, dt/ds=0, and physical velocities diverge. The inverse time map still has a cube-root branch point. Analytic continuation of these polynomials is not a unique Newtonian continuation through triple collision. No claim of general triple-collision regularization.

Executed JS evaluation at s=0,.25,.5,.75,.9,.99,1: physical time and scale agree with the exact ordinary-time expression up to 2e-15 absolute (excluding the inverse expression at collision, where its limiting value is zero). At s=.99, scale=.0001 and t=.6204026189981603. Ordinary-time Taylor radius is tc=.6204032394013997; regularized position series terminates. This improvement is specific to this control and changes the independent variable.

## General polynomial lifting, away from collisions

For each oriented pair e=(i,j), introduce d=r_j-r_i, h=v_j-v_i, u_e=(d dot d)^(-1/2) on the branch positive at initial real data. The lifted system is

r_i'=v_i,
v_i'=G sum_(j!=i) m_j (r_j-r_i) u_ij^3,
u_e'=-u_e^3 (d dot h).

The auxiliary constraint C_e=u_e²(d dot d)-1 satisfies C_e'=-2u_e²(d dot h) C_e, by direct differentiation. Thus C_e=0 is invariant given exact initial data; branch continuity implies equivalence with the original Newton equation locally. This is a 21-dimensional polynomial ODE of maximum total degree five, not a removal of collision singularities: u diverges at a real collision. The lifting replaces inverse powers and square roots in the vector field by ordinary multiplication, so derivatives of degree greater than five vanish. For the increasing-tree formula all trees containing a vertex of outdegree greater than five vanish in the lifted coordinates. This trades dimension for finite derivative order; it does not by itself establish faster evaluation or global convergence.

Executed JS comparison of polynomial convolution recurrence versus original body recurrence on the asymmetric fixture through position degree 24: maximum absolute component discrepancy 1.3877787807814457e-17, maximum coefficient residual of u²q-1 across all edges through degree 24 = 2.220446049250313e-16. Executable Rust reproduction pending.

## Next
Investigate general binary collision regularization separately from the exact triple collapse example; compare local planar Levi-Civita time/coordinate change and identify hypotheses. Evaluate bounded-degree tree pruning or polynomial coefficient recurrence as a separate algebraic experiment; no novelty claim. M01 literature audit and compiled QA remain open.
