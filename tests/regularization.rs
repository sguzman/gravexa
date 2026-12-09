use gravexa::coefficients;

fn mul(a: &[f64], b: &[f64], n: usize) -> Vec<f64> {
    (0..=n)
        .map(|k| (0..=k).map(|j| a[j] * b[k - j]).sum())
        .collect()
}

#[test]
fn polynomial_lift_matches_original() {
    let g = 0.7;
    let m = [1.2, 2.3, 0.8];
    let p = [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]];
    let v = [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]];
    let edges = [(0, 1), (0, 2), (1, 2)];
    let original = coefficients(g, m, p, v, 24).unwrap();
    let mut r = vec![p];
    let mut w = vec![v];
    let mut u = vec![edges.map(|(i, j)| {
        (0..3)
            .map(|c| (p[j][c] - p[i][c]).powi(2))
            .sum::<f64>()
            .sqrt()
            .recip()
    })];
    for n in 0..24 {
        let mut acc = [[0.0; 3]; 3];
        let mut du = [0.0; 3];
        for (e, (i, j)) in edges.into_iter().enumerate() {
            let z: Vec<_> = u.iter().map(|x| x[e]).collect();
            let cube = mul(&mul(&z, &z, n), &z, n);
            let mut dh = vec![0.0; n + 1];
            for c in 0..3 {
                let d: Vec<_> = r.iter().map(|x| x[j][c] - x[i][c]).collect();
                let h: Vec<_> = w.iter().map(|x| x[j][c] - x[i][c]).collect();
                for (x, y) in dh.iter_mut().zip(mul(&d, &h, n)) {
                    *x += y;
                }
                let f = mul(&cube, &d, n)[n];
                acc[i][c] += g * m[j] * f;
                acc[j][c] -= g * m[i] * f;
            }
            du[e] = -mul(&cube, &dh, n)[n] / (n + 1) as f64;
        }
        r.push(w[n].map(|x| x.map(|y| y / (n + 1) as f64)));
        w.push(acc.map(|x| x.map(|y| y / (n + 1) as f64)));
        u.push(du);
    }
    for (x, y) in r
        .iter()
        .flatten()
        .flatten()
        .zip(original.iter().flatten().flatten())
    {
        assert!((x - y).abs() < 1e-14);
    }
    for (e, (i, j)) in edges.into_iter().enumerate() {
        let z: Vec<_> = u.iter().map(|x| x[e]).collect();
        let mut q = vec![0.0; 25];
        for c in 0..3 {
            let d: Vec<_> = r.iter().map(|x| x[j][c] - x[i][c]).collect();
            for (x, y) in q.iter_mut().zip(mul(&d, &d, 24)) {
                *x += y;
            }
        }
        for (n, x) in mul(&mul(&z, &z, 24), &q, 24).into_iter().enumerate() {
            assert!((x - if n == 0 { 1.0 } else { 0.0 }).abs() < 1e-14);
        }
    }
}

#[test]
fn radial_time_change() {
    for i in 0..=100 {
        let z = 1.0 - i as f64 / 100.0;
        let t = (1.0 - z.powi(3)) / 3.0;
        assert!((z * z - (1.0 - 3.0 * t).powf(2.0 / 3.0)).abs() < 1e-12);
    }
}
