use gravexa::{State, Vec3, coefficients};

fn norm(x: Vec3) -> f64 {
    x.iter().map(|y| y * y).sum::<f64>().sqrt()
}
fn sub(a: Vec3, b: Vec3) -> Vec3 {
    std::array::from_fn(|c| a[c] - b[c])
}
fn add(a: Vec3, b: Vec3, k: f64) -> Vec3 {
    std::array::from_fn(|c| a[c] + k * b[c])
}
fn bounds(g: f64, m: [f64; 3], p: State, v: State) -> (f64, f64) {
    let delta = norm(sub(p[0], p[1]))
        .min(norm(sub(p[0], p[2])))
        .min(norm(sub(p[1], p[2])));
    let rho = delta / 8.0;
    let gm = g * m.iter().sum::<f64>();
    let speed = v.into_iter().map(norm).fold(0.0_f64, f64::max);
    let t = (rho / (2.0 * speed))
        .min((rho * delta.powi(2) / (5.0 * gm)).sqrt())
        .min((delta.powi(3) / (100.0 * gm)).sqrt());
    (rho, t)
}
fn fixture() -> (f64, [f64; 3], State, State) {
    (
        0.7,
        [1.2, 2.3, 0.8],
        [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]],
        [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]],
    )
}
#[test]
fn cauchy_coefficient_bound() {
    let (g, m, p, v) = fixture();
    let (rho, t) = bounds(g, m, p, v);
    let a = coefficients(g, m, p, v, 80).unwrap();
    for (n, term) in a.iter().enumerate().skip(1) {
        assert!(
            term.iter()
                .all(|r| norm(*r) * t.powi(n as i32) / rho <= 1.0 + 1e-12)
        );
    }
}
#[test]
fn circular_exact_control() {
    let p = [
        [1.0, 0.0, 0.0],
        [-0.5, 3.0_f64.sqrt() / 2.0, 0.0],
        [-0.5, -3.0_f64.sqrt() / 2.0, 0.0],
    ];
    let omega = 3.0_f64.powf(-0.25);
    let v = p.map(|r| [-omega * r[1], omega * r[0], 0.0]);
    let (rho, t) = bounds(1.0, [1.0; 3], p, v);
    let a = coefficients(1.0, [1.0; 3], p, v, 24).unwrap();
    let mut expected = p;
    for (n, term) in a.iter().enumerate() {
        for (r, e) in term.iter().zip(expected) {
            assert!(norm(sub(*r, e)) < 1e-12);
        }
        expected = expected.map(|r| {
            [
                -omega * r[1] / (n + 1) as f64,
                omega * r[0] / (n + 1) as f64,
                0.0,
            ]
        });
    }
    for n in [1, 2, 4, 8] {
        let time = 0.95 * t;
        let estimate = a[..=n]
            .iter()
            .enumerate()
            .fold([0.0; 3], |r, (k, x)| add(r, x[0], time.powi(k as i32)));
        let exact = [(omega * time).cos(), (omega * time).sin(), 0.0];
        assert!(norm(sub(estimate, exact)) <= rho * 0.95_f64.powi(n as i32 + 1) / 0.05);
    }
}
fn force(d: &[Vec3]) -> Vec3 {
    let n = d.len() - 1;
    let q: Vec<f64> = (0..=n)
        .map(|k| {
            (0..=k)
                .map(|l| d[l].iter().zip(d[k - l]).map(|(x, y)| x * y).sum::<f64>())
                .sum()
        })
        .collect();
    let mut h = vec![q[0].powf(-1.5)];
    for k in 1..=n {
        h.push(
            (1..=k)
                .map(|l| (-(k as f64) - 0.5 * l as f64) * q[l] * h[k - l])
                .sum::<f64>()
                / (k as f64 * q[0]),
        );
    }
    std::array::from_fn(|c| (0..=n).map(|k| d[k][c] * h[n - k]).sum())
}
#[test]
fn jacobi_recurrence() {
    let (g, m, p, v) = fixture();
    let s = m[0] + m[1];
    let total = s + m[2];
    let u = m[0] / s;
    let w = m[1] / s;
    let jac = |r: State| {
        [
            sub(r[1], r[0]),
            sub(r[2], add(r[0].map(|x| u * x), r[1], w)),
        ]
    };
    let mut b = vec![jac(p), jac(v)];
    let a = coefficients(g, m, p, v, 21).unwrap();
    for n in 0..20 {
        let x: Vec<_> = b[..=n].iter().map(|r| r[0]).collect();
        let d13: Vec<_> = b[..=n].iter().map(|r| add(r[1], r[0], w)).collect();
        let d23: Vec<_> = b[..=n].iter().map(|r| add(r[1], r[0], -u)).collect();
        let f = force(&x);
        let h = force(&d13);
        let k = force(&d23);
        let den = ((n + 1) * (n + 2)) as f64;
        b.push([
            std::array::from_fn(|c| g * (-s * f[c] + m[2] * (k[c] - h[c])) / den),
            std::array::from_fn(|c| -g * total * (u * h[c] + w * k[c]) / den),
        ]);
        for (actual, expected) in b[n + 2].iter().zip(jac(a[n + 2])) {
            assert!(norm(sub(*actual, expected)) < 1e-14);
        }
    }
}
