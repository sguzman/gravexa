# M11: Held-out configurations, higher orders, denominator screening

Executed the standalone source in scripts/resummation.mjs in the JS runtime; full results persisted in resummation-sweep.json. Node is an optional reproduction route for this already-executed JS experiment, not a new project dependency. Three configurations (baseline and two changed initial states), four diagonal Padé orders k=4,8,10,12, five target times 1,2,3,4,6. All methods use binary64. Independent RK4 and recentered Taylor references agree within 2.36e-14 maximum position coordinate discrepancy; RK4 refinement within 3.60e-14. No certified reference error.

| Fixture | k | Error at t=6 | Sign-change brackets in Q across all 9 components |
|---|---:|---:|---:|
| baseline | 4 | .06664265785547924 | 1 |
| baseline | 8 | .017568876144058887 | 1 |
| baseline | 10 | .0002557908579075008 | 0 |
| baseline | 12 | .00008163577437769742 | 1 |
| A | 4 | .0014643851395432783 | 0 |
| A | 8 | .000005362734477820652 | 0 |
| A | 10 | .0000010162540093894279 | 3 |
| A | 12 | 8.659963413037985e-9 | 0 |
| B | 4 | .0021756998546396122 | 0 |
| B | 8 | .000002407387924563409 | 1 |
| B | 10 | 4.6919875273943035e-7 | 0 |
| B | 12 | 3.460244979436311e-9 | 1 |

Denominators evaluated on [0,6] at spacing .001; 6/12 fixture/order combinations have at least one sampled sign-change bracket, total 8 brackets. In particular baseline [8/8], despite excellent endpoint accuracy, has a denominator sign change on (3.116,3.117) in position coordinate index 1 (zero-based). These are candidate denominator zeros, not confirmed uncancelled poles: numerator cancellation and numerical roundoff are not excluded. No sign change is not a proof of pole absence; even-multiplicity roots or multiple roots in one cell could evade screening. Smallest elimination pivot/max pivot is logged as a scaling-sensitive heuristic, not a condition number. Higher orders improve the t=6 endpoint across all fixtures but not monotonically improve denominator safety. A reliable global approximation must address this failure mode. This completes the initial M11 numerical sweep, not certified analytic continuation.

Next M12: investigate precise special-function ansätze, beginning with coefficient recurrences and differential algebra. Retain validated continuation, denominator root/cancellation verification and higher precision checks as outstanding verification, rather than treating rational endpoint fits as closed forms.
