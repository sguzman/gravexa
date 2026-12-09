use gravexa::{State, Vec3, coefficients};

fn dot(a: Vec3, b: Vec3) -> f64 {
    a.into_iter().zip(b).map(|(x, y)| x * y).sum()
}

fn sub(a: Vec3, b: Vec3) -> Vec3 {
    std::array::from_fn(|c| a[c] - b[c])
}

#[test]
fn independent_derivatives_and_momentum() {
    let g = 0.7;
    let m = [1.2, 2.3, 0.8];
    let p = [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]];
    let v = [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]];
    let a = coefficients(g, m, p, v, 12).unwrap();
    let acc: State = std::array::from_fn(|i| {
        std::array::from_fn(|c| {
            (0..3)
                .filter(|&j| j != i)
                .map(|j| {
                    let d = sub(p[j], p[i]);
                    g * m[j] * d[c] / dot(d, d).powf(1.5)
                })
                .sum()
        })
    });
    for i in 0..3 {
        for c in 0..3 {
            let (mut jerk, mut snap) = (0.0, 0.0);
            for j in 0..3 {
                if i == j {
                    continue;
                }
                let d = sub(p[j], p[i]);
                let w = sub(v[j], v[i]);
                let b = sub(acc[j], acc[i]);
                let q = dot(d, d);
                let u = dot(d, w);
                let z = dot(w, w) + dot(d, b);
                jerk += g * m[j] * (w[c] / q.powf(1.5) - 3.0 * d[c] * u / q.powf(2.5));
                snap += g
                    * m[j]
                    * (b[c] / q.powf(1.5)
                        - 6.0 * w[c] * u / q.powf(2.5)
                        - 3.0 * d[c] * z / q.powf(2.5)
                        + 15.0 * d[c] * u * u / q.powf(3.5));
            }
            assert!((a[2][i][c] - acc[i][c] / 2.0).abs() < 1e-14);
            assert!((a[3][i][c] - jerk / 6.0).abs() < 1e-14);
            assert!((a[4][i][c] - snap / 24.0).abs() < 1e-14);
        }
    }
    for term in &a[2..] {
        for c in 0..3 {
            assert!(
                term.iter()
                    .zip(m)
                    .map(|(r, mass)| mass * r[c])
                    .sum::<f64>()
                    .abs()
                    < 1e-14
            );
        }
    }
}

#[test]
fn near_two_body_circular_limit() {
    let p = [[-1.0, 0.0, 0.0], [1.0, 0.0, 0.0], [0.0, 0.0, 10.0]];
    let v = [[0.0, -0.5, 0.0], [0.0, 0.5, 0.0], [0.0; 3]];
    let a = coefficients(1.0, [1.0, 1.0, 1e-10], p, v, 8).unwrap();
    let mut expected = [p[0], p[1]];
    for (n, term) in a.iter().enumerate() {
        for (actual, target) in term.iter().take(2).flatten().zip(expected.iter().flatten()) {
            assert!((actual - target).abs() < 1e-10, "degree {n}");
        }
        expected = expected.map(|r| {
            [
                -0.5 * r[1] / (n + 1) as f64,
                0.5 * r[0] / (n + 1) as f64,
                0.0,
            ]
        });
    }
}
