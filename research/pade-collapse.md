# M11: Equal-coefficient-budget Padé baseline

On the exact collapse control, normalize x=t/tc. The scalar function is f(x)=(1-x)^(2/3), with c0=1 and c_n=c_(n-1)(n-1-2/3)/n. Compare Taylor degree 2k and diagonal Padé [k/k] with the identical 2k+1 input coefficients.

For Q(x)=1+sum_(j=1)^k q_j x^j, solve sum_(j=1)^k c_(n-j) q_j=-c_n for n=k+1,...,2k. Then p_n=sum_(j=0)^n q_j c_(n-j) for n=0,...,k. This enforces Qf-P=O(x^(2k+1)), but does not guarantee accuracy or absence of poles away from zero.

Executed binary64 JS Gaussian elimination with partial pivoting and Horner evaluation. Absolute errors:
k | x | Taylor | Pade
2 | .5 | 9.55112912645717e-4 | 1.764613539332327e-4
2 | .8 | .01647723864819972 | .00543683483384455
2 | .95 | .0648653588821888 | .03322149362061316
2 | .99 | .10909662166387217 | .06785464049724965
4 | .5 | 2.302155631450642e-5 | 1.4720129393186454e-7
4 | .8 | .0029287147470328234 | .00010881487458197503
4 | .95 | .02687995680313293 | .004464134825868604
4 | .99 | .060206045784731696 | .0201554371571855
6 | .5 | 7.935313915963249e-7 | 1.2575218644172992e-10
6 | .8 | .0007046064548882347 | .0000022725986039140444
6 | .95 | .014198289664037023 | .000686548749720628
6 | .99 | .04084715773783136 | .007603219913368042
8 | .5 | 3.208462617809715e-8 | 1.0691447727140257e-13
8 | .8 | .0001943568305794452 | 4.790834651213771e-8
8 | .95 | .008356483429651673 | .000108917532722963
8 | .99 | .030304659516982843 | .003129975247981101

Padé wins all 16 comparisons. Q nonzero at all sampled points; for k=8 at x=.99, Q=.0005084377610939939. No pole exclusion on an entire interval, error certification, precision study or general orbit conclusion. Exact collapse is a favorable single branch-point control. Rust test reproduces comparison, not yet compiled. Next compare conformal map and continuation, entire and conjugate controls, and then asymmetric trajectories against independent numerical reference.
