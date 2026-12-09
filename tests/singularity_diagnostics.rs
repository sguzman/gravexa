use gravexa::coefficients;

fn fit(c: &[f64], lo: usize, hi: usize) -> (f64, f64) {
    let points: Vec<_> = (lo..=hi)
        .map(|n| (1.0 / n as f64, c[n] / c[n - 1]))
        .collect();
    let count = points.len() as f64;
    let x = points.iter().map(|p| p.0).sum::<f64>() / count;
    let y = points.iter().map(|p| p.1).sum::<f64>() / count;
    let slope = points.iter().map(|p| (p.0 - x) * (p.1 - y)).sum::<f64>()
        / points.iter().map(|p| (p.0 - x).powi(2)).sum::<f64>();
    let intercept = y - slope * x;
    (1.0 / intercept, -slope / intercept - 1.0)
}

#[test]
fn asymmetric_diagnostics_reproduce() {
    let a = coefficients(
        0.7,
        [1.2, 2.3, 0.8],
        [[1.0, 2.0, -1.0], [-2.0, 0.4, 0.7], [0.3, -1.1, 2.0]],
        [[0.3, -0.2, 0.1], [-0.1, 0.4, -0.3], [0.2, 0.1, 0.5]],
        120,
    )
    .unwrap();
    let c: Vec<_> = a.iter().map(|r| r[0][0]).collect();
    let expected = [
        3.30400212599192,
        3.060426026785404,
        2.9619448541520352,
        2.9075102183477664,
        2.8725764351050502,
        2.8480851405879832,
    ];
    for (j, n) in (20..=120).step_by(20).enumerate() {
        let norm = a[n]
            .iter()
            .map(|r| r.iter().map(|x| x * x).sum::<f64>().sqrt())
            .fold(0.0_f64, f64::max);
        assert!((norm.powf(-1.0 / n as f64) - expected[j]).abs() < 1e-8);
    }
    assert!(fit(&c, 11, 20).0 > 0.0);
    assert!(fit(&c, 31, 40).0 < 0.0);
}

#[test]
fn conjugate_pair_defeats_real_ratio_fit() {
    let mut c = vec![2.0];
    let mut binomial = 1.0;
    for n in 1..=120 {
        binomial *= (n as f64 - 1.0 - 2.0 / 3.0) / n as f64;
        c.push(2.0 * binomial * (n as f64 * std::f64::consts::PI / 3.0).cos());
    }
    assert!((c[120].abs().powf(-1.0 / 120.0) - 1.0749441677121885).abs() < 1e-12);
    assert!(fit(&c, 11, 20).0 > 2.0);
    assert!(fit(&c, 111, 120).0 < 0.0);
}
