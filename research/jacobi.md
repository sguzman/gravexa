# M06: Jacobi acceleration reduction

Define s=m1+m2, M=s+m3, x=r2-r1, y=r3-(m1*r1+m2*r2)/s, u=m1/s, w=m2/s.
Set f(d)=d/(d dot d)^(3/2), B=f(y+w*x), C=f(y-u*x).

Direct subtraction of the body accelerations gives

x'' = -G s f(x) + G m3 (C-B)
y'' = -G M (u B+w C).

The center of mass R is affine. Recover r1=R-(m3/M)y-w*x, r2=R-(m3/M)y+u*x, r3=R+(s/M)y.
The reduced system has 12 phase coordinates instead of 18, with the missing 6 encoded by affine R. The same equations follow from the diagonal Jacobi kinetic energy and pair potential in conservation.md. For Taylor coefficients, apply the existing convolution and inverse-power recurrence separately to x,y+w*x,y-u*x, then divide each reduced acceleration coefficient by (n+1)(n+2). No dependence on R remains.

The equations are derived by substitution; the reduced recurrence numerical comparison and compiled Rust verification are pending. The invariant and scaling Rust tests in tests/conservation.rs persist the prior JavaScript experiment; their execution is pending.
