# M05: Block-support pruning

For F(r,v)=(v,A(r)), let P(T), V(T) be Boolean upper bounds on nonzero position and velocity components of an elementary differential. A leaf has both true. For nonleaves P(T) holds only for a unary root whose child has V true; V(T) holds only if every child has P true. Proof by induction: derivatives of v vanish above order one, and its first derivative selects only the velocity block. Every derivative of A acts exclusively on position directions; multilinearity annihilates any zero direction. Thus a false flag proves an identically zero block, not merely a numerical cancellation. True flags are not proofs of nonzero values.

Position coefficients may therefore sum only P-admissible trees with the same gamma sigma weights. This applies to any autonomous second-order system with position-only acceleration, not uniquely Newtonian gravity.

## Enumeration and evidence

Canonical unordered shape enumeration in JavaScript produced the following counts:
n | all | P | V | neither
1 | 1 | 1 | 1 | 0
2 | 1 | 1 | 1 | 0
3 | 2 | 1 | 2 | 0
4 | 4 | 2 | 3 | 0
5 | 9 | 3 | 6 | 1
6 | 20 | 6 | 10 | 5
7 | 48 | 10 | 20 | 19
8 | 115 | 20 | 36 | 60
9 | 286 | 36 | 72 | 179
10 | 719 | 72 | 137 | 511
11 | 1842 | 137 | 275 | 1431
12 | 4766 | 275 | 541 | 3951

At degree 12 the position sum retains 275 shapes, versus 4766 untyped shapes and 39916800 increasing labelled trees (approximately 17.33x and 145152x fewer respectively). Counts are not runtime benchmarks.

Independent JS evaluation of all shapes through degree 9 on the asymmetric fixture in low-order.md checked excluded blocks and full versus pruned coefficient sums: maximum excluded absolute component and maximum difference were exactly zero at every degree. Rust tests persisted for counts through 12 and coefficient checks through 8, not compiled. This is structural support pruning, not proof of all possible cancellations.

Next derive a direct second-order tree/forest generating function and enumerate admissible shapes without first generating rejected trees. Investigate gravity pair sparsity after that.
