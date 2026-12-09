# M09: Competing singularities and asymmetric diagnostics

Executed JS binary64 original body recurrence through degree 120, using the asymmetric fixture in low-order.md. Root estimate is (max_i ||a[i,n]||)^(-1/n), and the Domb–Sykes fit uses ordinary least squares of signed scalar ratios c_n/c_(n-1) against 1/n over the final 10 degrees ending at n. Fitted real location=1/intercept, exponent=-slope/intercept-1. Negative fitted locations are not negative radii. Neither diagnostic is a rigorous bound.

n | root | x location | x exponent | y location | y exponent
20 | 3.30400212599192 | 0.9778121592622179 | 12.220967499344567 | 2.1104003930356576 | 26.674031188544692
40 | 3.060426026785404 | -0.9264372059120396 | 27.093819919001735 | -46.458015693288715 | -540.298069070371
60 | 2.9619448541520352 | 3.068427881070483 | 76.22690318842714 | 4.323583971451733 | 143.84958540923762
80 | 2.9075102183477664 | -0.4790546805324409 | 62.942425649970225 | 1.2001124111004318 | 110.85165057585282
100 | 2.8725764351050502 | 0.022938833389832918 | 93.21266491243173 | 0.23407732233162415 | 105.28811966712738
120 | 2.8480851405879832 | 0.5118015209567983 | 131.7257811240185 | -0.02480457541595279 | 115.53847556373681

The fitted locations and exponents are unstable across windows and coordinates. Reject the single-real-algebraic-singularity inference on this fixture. This does not prove the presence of complex singularities or their number. Floating point error and subdominant terms are alternative explanations.

## Synthetic conjugate-pair control
H(t)=(1-exp(i*pi/3)t)^(2/3)+(1-exp(-i*pi/3)t)^(2/3), using branches analytic at zero. Exactly two nearest branch points at exp(±i*pi/3), radius 1. Its real coefficients are 2 cos(n*pi/3) times (-1)^n binom(2/3,n). This is a synthetic diagnostic control, not a gravitational orbit.

n | root | fitted location | fitted exponent
20 | 1.3740630623551522 | 4.105418794592798 | -5.118482625127089
40 | 1.2069841566218298 | 0.42911342857271856 | 27.04822430985281
80 | 1.1147064129165205 | -0.7421875944175106 | 93.53844822202484
120 | 1.0749441677121885 | -0.36098718234679644 | 141.12051735482646

The root method trends toward the known radius while single-real ratio fitting fails. Next test a conjugate-pair-aware recurrence/fit (e.g. scaled coefficient second-order recurrence) against controls and asymmetric data; require window stability and precision checks before interpretation.

Rust reproduction tests are committed; not compiled. The executed checks above used JS, not the Rust toolchain.
