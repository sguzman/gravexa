# M05: Direct enumeration and generating function

Let P(z)=sum p_n z^n count position-admissible unlabelled rooted trees. V(z) counts velocity-admissible trees. By the block-support proof, V is a root with an unordered multiset of P children (including empty); P is a leaf or a unary root with a V child. The decomposition is disjoint and unique within each class (a shape may belong to both classes).

V(z)=z product_{k>=1}(1-z^k)^(-p_k).
P(z)=z+z V(z)=z+z^2 product_{k>=1}(1-z^k)^(-p_k).

These are formal power series; no analytic convergence is asserted. Let E=P/z^2-1/z denote the product (equivalently E=(P-z)/z^2). With e_0=1 and b_k=sum_{d|k} d p_d, logarithmic differentiation gives n e_n=sum_{k=1}^n b_k e_{n-k}. Thus p_1=1 and p_{n+2}=e_n for n>=0. This triangular recurrence counts tree shapes, not trajectory coefficients.

Executed BigInt arithmetic through degree 30 in JS; degrees 1–12 match the prior exhaustive shape counts. Counts 13–30: 541,1098,2208,4521,9240,19084,39451,82113,171240,358794,753460,1587740,3353192,7100909,15067924,32044456,68272854,145730675. No asymptotic growth theorem claimed.

Direct Rust generator constructs a leaf or a unary root over a velocity root whose children come exclusively from the earlier P pool. Canonical tree identity and gamma/sigma weight comparison with exhaustive filtering through degree 12, plus coefficient comparison through degree 8, are committed as tests; compilation pending. The shape count grows substantially even after pruning; direct enumeration does not solve complexity or trajectory convergence.

Next: pair-labelled derivatives in relative coordinates, exploit interaction sparsity, and assess whether useful further reductions exist before concluding M05.
