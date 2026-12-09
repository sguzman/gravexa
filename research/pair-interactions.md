# M05/M06: Pair interaction coordinates

Orient edges 12,13,23 from lower to higher index. Let D=[[-1,1,0],[-1,0,1],[0,-1,1]], M=diag(m1,m2,m3), W=diag(m1*m2,m1*m3,m2*m3). Matrices act on body/edge indices, leaving Cartesian components unchanged. Define d=Dr and f(d)_e=d_e/(d_e dot d_e)^(3/2).

Newton's equation is r''=-G M^(-1) D^T W f(d). Applying D yields

d''=-G K f(d), K=D M^(-1) D^T W,

K=[[m1+m2,m3,-m3],[m2,m1+m3,m2],[-m1,m1,m2+m3]].

The matrix is rank 2 for positive masses: D has rank 2 and D M^(-1) D^T is positive semidefinite with rank 2; W is invertible. With l=(1,-1,1), l^T D=0 hence l^T K=0 and d12-d13+d23=0 is preserved. Initial positions/velocities determine center-of-mass affine motion; recovery from d12=x,d13=y is r1=R-(m2*x+m3*y)/sum(m), r2=r1+x, r3=r1+y.

## Edge-specific elementary differentials

For k>=0, the acceleration derivative on directions h_1,...,h_k is -G K times the vector of pair derivatives D^k f(d_e)[h_1,e,...,h_k,e]. All mixed derivatives across different edge inputs vanish before multiplication by K. Thus a gravity derivative vertex can be contracted as a sum of three same-edge directional derivatives instead of summing over independent edge indices per child. This is an exact algebraic reduction, not an additional universal shape-count reduction: K has no zero entries for positive masses, so edge labels can propagate to every edge. Restricting to independent edges x,y introduces f(y-x) and likewise does not make the interaction diagonal. Do not claim further tree pruning from this alone.

## Executed check

JS compared body-coordinate and edge-coordinate coefficient recurrences on the asymmetric fixture in low-order.md through degree 19. Maximum absolute discrepancy 1.734723475976807e-17; maximum triangle closure residual 2.0816681711721685e-17 across degrees 2–19. Both below 1e-14. This is a numerical cross-check of linear coordinate transformation, not a compiled Rust test or independent orbit integration.

## Next

M05 analytical reduction work is provisionally complete; compilation and literature audit remain open. Proceed to M06/M07: independent coordinates and conservation identities, especially coefficient-level energy and angular momentum. Revisit performance only with actual measurements.
