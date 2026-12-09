use gravexa::coefficients;

fn fit(c: &[f64], lo: usize, hi: usize, alpha: f64, scale: f64) -> (f64, f64) {
    let mut b = 1.0;
    let mut y = vec![c[0]];
    for (n, x) in c.iter().enumerate().take(hi + 1).skip(1) {
        b *= (n as f64 - 1.0 - alpha) / n as f64;
        y.push(x * scale.powi(n as i32) / b);
    }
    let (mut xx, mut xy, mut yy, mut xz, mut yz) = (0.0, 0.0, 0.0, 0.0, 0.0);
    for n in lo..=hi {
        let d = y[n].hypot(y[n - 1]).hypot(y[n - 2]);
        let (x, v, z) = (y[n - 1] / d, y[n - 2] / d, y[n] / d);
        xx += x * x;
        xy += x * v;
        yy += v * v;
        xz += x * z;
        yz += v * z;
    }
    let det = xx * yy - xy * xy;
    let a = (xz * yy - yz * xy) / det;
    let b = (yz * xx - xz * xy) / det;
    assert!(b < 0.0 && a * a + 4.0 * b < 0.0);
    (scale / (-b).sqrt(), (a / (2.0 * (-b).sqrt())).acos())
}

#[test]
fn conjugate_control() {
    let theta = std::f64::consts::PI / 3.0;
    let mut c = vec![2.0];
    let mut b = 1.0;
    for n in 1..=120 {
        b *= (n as f64 - 1.0 - 2.0 / 3.0) / n as f64;
        c.push(2.0 * b * (n as f64 * theta).cos());
    }
    let noisy: Vec<_> = c
        .iter()
        .enumerate()
        .map(|(n, x)| x * (1.0 + 1e-8 * (17.0 * n as f64).sin()))
        .collect();
    for n in [40, 80, 120] {
        for (input, tol) in [(&c, 1e-12), (&noisy, 1e-8)] {
            let (r, t) = fit(input, n - 19, n, 2.0 / 3.0, 1.0);
            assert!((r - 1.0).abs() < tol && (t - theta).abs() < tol);
        }
    }
}

#[test]
fn asymmetric_candidates() {
    let a = coefficients(
        0.7,
        [1.2, 2.3, 0.8],
        [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]],
        [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]],
        120,
    )
    .unwrap();
    for (j, expected) in [2.739608174913835, 2.7375722720771045]
        .into_iter()
        .enumerate()
    {
        let c: Vec<_> = a.iter().map(|r| r[0][j]).collect();
        let (r, t) = fit(&c, 101, 120, 2.0 / 3.0, 2.7);
        assert!((r - expected).abs() < 1e-5);
        assert!((t - 2.996).abs() < 0.005);
    }
}
