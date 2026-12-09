use gravexa::coefficients;

#[test]
fn exact_homothetic_collapse() {
    let k = 1.0 / 3.0_f64.sqrt();
    let tc = (2.0 / (9.0 * k)).sqrt();
    let p = [
        [1.0, 0.0, 0.0],
        [-0.5, 3.0_f64.sqrt() / 2.0, 0.0],
        [-0.5, -3.0_f64.sqrt() / 2.0, 0.0],
    ];
    let v = p.map(|r| r.map(|x| -2.0 * x / (3.0 * tc)));
    let a = coefficients(1.0, [1.0; 3], p, v, 80).unwrap();
    let mut exact = 1.0;
    for (n, term) in a.iter().enumerate().skip(1) {
        exact *= (n as f64 - 1.0 - 2.0 / 3.0) / (n as f64 * tc);
        for (actual, initial) in term.iter().flatten().zip(p.iter().flatten()) {
            assert!((actual - exact * initial).abs() / exact.abs() < 1e-11);
        }
    }
    for n in [5, 10, 20, 40, 80] {
        let r = a[n][0][0] / a[n - 1][0][0];
        let previous = a[n - 1][0][0] / a[n - 2][0][0];
        let intercept = n as f64 * r - (n - 1) as f64 * previous;
        let exponent = n as f64 * (1.0 - r / intercept) - 1.0;
        assert!((1.0 / intercept - tc).abs() < 1e-9);
        assert!((exponent - 2.0 / 3.0).abs() < 1e-8);
    }
}
