use gravexa::{Vec3, coefficients};

fn dot(a: Vec3, b: Vec3) -> f64 {
    a.into_iter().zip(b).map(|(x, y)| x * y).sum()
}

fn cross(a: Vec3, b: Vec3) -> Vec3 {
    [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0],
    ]
}

fn sub(a: Vec3, b: Vec3) -> Vec3 {
    std::array::from_fn(|c| a[c] - b[c])
}

fn power(q: &[f64], alpha: f64) -> Vec<f64> {
    let mut s = vec![q[0].powf(alpha)];
    for n in 1..q.len() {
        let x = (1..=n)
            .map(|k| ((alpha + 1.0) * k as f64 - n as f64) * q[k] * s[n - k])
            .sum::<f64>()
            / (n as f64 * q[0]);
        s.push(x);
    }
    s
}

#[test]
fn invariant_and_scaling_coefficients() {
    let g = 0.7;
    let m = [1.2, 2.3, 0.8];
    let p = [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]];
    let v = [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]];
    let a = coefficients(g, m, p, v, 17).unwrap();
    let b: Vec<_> = a
        .iter()
        .skip(1)
        .enumerate()
        .map(|(n, r)| r.map(|x| x.map(|y| y * (n + 1) as f64)))
        .collect();
    for n in 1..=16 {
        let mut e = 0.0;
        let mut l = [0.0; 3];
        for i in 0..3 {
            for k in 0..=n {
                e += 0.5 * m[i] * dot(b[k][i], b[n - k][i]);
                let c = cross(a[k][i], b[n - k][i]);
                for j in 0..3 {
                    l[j] += m[i] * c[j];
                }
            }
            for j in i + 1..3 {
                let d: Vec<_> = a[..=n].iter().map(|r| sub(r[j], r[i])).collect();
                let q: Vec<_> = (0..=n)
                    .map(|k| (0..=k).map(|t| dot(d[t], d[k - t])).sum())
                    .collect();
                e -= g * m[i] * m[j] * power(&q, -0.5)[n];
            }
        }
        assert!(e.abs() < 1e-14);
        assert!(l.iter().all(|x| x.abs() < 1e-14));
    }
    let perm = [2, 0, 1];
    let permuted = coefficients(
        g,
        perm.map(|i| m[i]),
        perm.map(|i| p[i]),
        perm.map(|i| v[i]),
        17,
    )
    .unwrap();
    let lambda: f64 = 2.5;
    let mu = 1.7;
    let beta = (lambda.powi(3) / mu).sqrt();
    let scaled = coefficients(
        g,
        m.map(|x| mu * x),
        p.map(|r| r.map(|x| lambda * x)),
        v.map(|r| r.map(|x| lambda * x / beta)),
        17,
    )
    .unwrap();
    for n in 0..a.len() {
        for i in 0..3 {
            for c in 0..3 {
                assert!((permuted[n][i][c] - a[n][perm[i]][c]).abs() < 1e-14);
                assert!(
                    (scaled[n][i][c] - lambda * beta.powi(-(n as i32)) * a[n][i][c]).abs() < 1e-14
                );
            }
        }
    }
}
