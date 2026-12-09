use gravexa::{State, Vec3, coefficients};

type Phase = [f64; 18];

fn dot(a: Vec3, b: Vec3) -> f64 {
    a.into_iter().zip(b).map(|(x, y)| x * y).sum()
}

fn sub(a: Vec3, b: Vec3) -> Vec3 {
    std::array::from_fn(|c| a[c] - b[c])
}

// Partition directions into singletons and pairs, each exactly once.
fn scalar(d: Vec3, h: &[Vec3], k: usize) -> f64 {
    if h.is_empty() {
        return (0..k).fold(dot(d, d).powf(-1.5 - k as f64), |x, j| {
            x * (-1.5 - j as f64)
        });
    }
    let mut sum = 2.0 * dot(d, h[0]) * scalar(d, &h[1..], k + 1);
    for j in 1..h.len() {
        let rest: Vec<_> = h
            .iter()
            .enumerate()
            .filter(|(i, _)| *i != 0 && *i != j)
            .map(|(_, x)| *x)
            .collect();
        sum += 2.0 * dot(h[0], h[j]) * scalar(d, &rest, k + 1);
    }
    sum
}

fn field(g: f64, m: [f64; 3], p: State, v: State, h: &[Phase]) -> Phase {
    let mut out = [0.0; 18];
    for i in 0..3 {
        for c in 0..3 {
            out[3 * i + c] = match h.len() {
                0 => v[i][c],
                1 => h[0][9 + 3 * i + c],
                _ => 0.0,
            };
        }
        for j in 0..3 {
            if i == j {
                continue;
            }
            let d = sub(p[j], p[i]);
            let hs: Vec<Vec3> = h
                .iter()
                .map(|x| std::array::from_fn(|c| x[3 * j + c] - x[3 * i + c]))
                .collect();
            let s = scalar(d, &hs, 0);
            for c in 0..3 {
                let mut f = d[c] * s;
                for (l, x) in hs.iter().enumerate() {
                    let rest: Vec<_> = hs
                        .iter()
                        .enumerate()
                        .filter(|(k, _)| *k != l)
                        .map(|(_, y)| *y)
                        .collect();
                    f += x[c] * scalar(d, &rest, 0);
                }
                out[9 + 3 * i + c] += g * m[j] * f;
            }
        }
    }
    out
}

#[derive(Clone)]
struct Tree {
    children: Vec<Tree>,
    size: usize,
    gamma: u64,
    sigma: u64,
}

fn factorial(n: usize) -> u64 {
    (1..=n as u64).product()
}

fn generate(
    pool: &[Tree],
    rem: usize,
    start: usize,
    chosen: &mut Vec<usize>,
    out: &mut Vec<Tree>,
    n: usize,
) {
    if rem == 0 {
        let children: Vec<_> = chosen.iter().map(|&i| pool[i].clone()).collect();
        let gamma = n as u64 * children.iter().map(|t| t.gamma).product::<u64>();
        let mut sigma = children.iter().map(|t| t.sigma).product::<u64>();
        let mut i = 0;
        while i < chosen.len() {
            let mut j = i + 1;
            while j < chosen.len() && chosen[j] == chosen[i] {
                j += 1;
            }
            sigma *= factorial(j - i);
            i = j;
        }
        out.push(Tree {
            children,
            size: n,
            gamma,
            sigma,
        });
        return;
    }
    for i in start..pool.len() {
        if pool[i].size <= rem {
            chosen.push(i);
            generate(pool, rem - pool[i].size, i, chosen, out, n);
            chosen.pop();
        }
    }
}

fn shapes(max: usize) -> Vec<Vec<Tree>> {
    let mut by_order = vec![Vec::new()];
    let mut pool = Vec::new();
    for n in 1..=max {
        let mut out = Vec::new();
        generate(&pool, n - 1, 0, &mut Vec::new(), &mut out, n);
        pool.extend(out.iter().cloned());
        by_order.push(out);
    }
    by_order
}

fn evaluate(t: &Tree, g: f64, m: [f64; 3], p: State, v: State) -> Phase {
    let h: Vec<_> = t.children.iter().map(|c| evaluate(c, g, m, p, v)).collect();
    field(g, m, p, v, &h)
}

#[test]
fn tree_counts_and_weights() {
    let expected = [1, 1, 2, 4, 9, 20, 48, 115, 286, 719, 1842, 4766];
    for (n, ts) in shapes(12).iter().enumerate().skip(1) {
        assert_eq!(ts.len(), expected[n - 1]);
        let mut sum = 0;
        for t in ts {
            let denom = t.gamma * t.sigma;
            assert_eq!(factorial(n) % denom, 0);
            sum += factorial(n) / denom;
        }
        assert_eq!(sum, factorial(n - 1));
    }
}

#[test]
fn compressed_tree_coefficients() {
    let g = 0.7;
    let m = [1.2, 2.3, 0.8];
    let p = [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]];
    let v = [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]];
    let a = coefficients(g, m, p, v, 8).unwrap();
    for (n, ts) in shapes(8).iter().enumerate().skip(1) {
        let mut total = [0.0; 18];
        for t in ts {
            let w = 1.0 / (t.gamma * t.sigma) as f64;
            for (x, y) in total.iter_mut().zip(evaluate(t, g, m, p, v)) {
                *x += w * y;
            }
        }
        for (x, y) in total.iter().zip(a[n].iter().flatten()) {
            assert!((x - y).abs() < 1e-14, "degree {n}");
        }
    }
}

fn support(t: &Tree) -> (bool, bool) {
    let p = t.children.is_empty() || (t.children.len() == 1 && support(&t.children[0]).1);
    let v = t.children.iter().all(|c| support(c).0);
    (p, v)
}

#[test]
fn structural_support_counts() {
    let positions = [1, 1, 1, 2, 3, 6, 10, 20, 36, 72, 137, 275];
    let velocities = [1, 1, 2, 3, 6, 10, 20, 36, 72, 137, 275, 541];
    for (n, ts) in shapes(12).iter().enumerate().skip(1) {
        assert_eq!(ts.iter().filter(|t| support(t).0).count(), positions[n - 1]);
        assert_eq!(
            ts.iter().filter(|t| support(t).1).count(),
            velocities[n - 1]
        );
    }
}

#[test]
fn structural_pruning_preserves_coefficients() {
    let g = 0.7;
    let m = [1.2, 2.3, 0.8];
    let p = [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]];
    let v = [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]];
    let a = coefficients(g, m, p, v, 8).unwrap();
    for (n, ts) in shapes(8).iter().enumerate().skip(1) {
        let mut total = [0.0; 9];
        for t in ts {
            let (pos, vel) = support(t);
            let value = evaluate(t, g, m, p, v);
            if !pos {
                assert!(value[..9].iter().all(|x| *x == 0.0));
            }
            if !vel {
                assert!(value[9..].iter().all(|x| *x == 0.0));
            }
            if pos {
                for (x, y) in total.iter_mut().zip(value) {
                    *x += y / (t.gamma * t.sigma) as f64;
                }
            }
        }
        for (x, y) in total.iter().zip(a[n].iter().flatten()) {
            assert!((x - y).abs() < 1e-14, "degree {n}");
        }
    }
}

fn position_shapes(max: usize) -> Vec<Vec<Tree>> {
    let mut by_order = vec![Vec::new()];
    let mut pool = Vec::new();
    for n in 1..=max {
        let out = if n == 1 {
            vec![Tree {
                children: vec![],
                size: 1,
                gamma: 1,
                sigma: 1,
            }]
        } else {
            let mut velocity_roots = Vec::new();
            generate(&pool, n - 2, 0, &mut Vec::new(), &mut velocity_roots, n - 1);
            velocity_roots
                .into_iter()
                .map(|child| Tree {
                    size: n,
                    gamma: n as u64 * child.gamma,
                    sigma: child.sigma,
                    children: vec![child],
                })
                .collect()
        };
        pool.extend(out.iter().cloned());
        by_order.push(out);
    }
    by_order
}

fn canonical(t: &Tree) -> String {
    let mut children: Vec<_> = t.children.iter().map(canonical).collect();
    children.sort_unstable();
    format!("({})", children.concat())
}

#[test]
fn direct_generator_matches_filtered_shapes() {
    let direct = position_shapes(12);
    for (n, all) in shapes(12).iter().enumerate().skip(1) {
        let mut expected: Vec<_> = all
            .iter()
            .filter(|t| support(t).0)
            .map(|t| (canonical(t), t.gamma, t.sigma))
            .collect();
        let mut actual: Vec<_> = direct[n]
            .iter()
            .map(|t| (canonical(t), t.gamma, t.sigma))
            .collect();
        expected.sort_unstable();
        actual.sort_unstable();
        assert_eq!(actual, expected, "degree {n}");
    }
}

#[test]
fn directly_generated_position_coefficients() {
    let g = 0.7;
    let m = [1.2, 2.3, 0.8];
    let p = [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]];
    let v = [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]];
    let a = coefficients(g, m, p, v, 8).unwrap();
    for (n, ts) in position_shapes(8).iter().enumerate().skip(1) {
        let mut total = [0.0; 9];
        for t in ts {
            for (x, y) in total.iter_mut().zip(evaluate(t, g, m, p, v)) {
                *x += y / (t.gamma * t.sigma) as f64;
            }
        }
        for (x, y) in total.iter().zip(a[n].iter().flatten()) {
            assert!((x - y).abs() < 1e-14, "degree {n}");
        }
    }
}
