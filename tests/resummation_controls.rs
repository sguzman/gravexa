fn eval(p: &[f64], x: f64) -> f64 {
    p.iter().rev().fold(0.0, |a, b| a * x + b)
}
fn mul(a: &[f64], b: &[f64], n: usize) -> Vec<f64> {
    (0..=n)
        .map(|k| {
            (0..=k)
                .map(|j| a.get(j).copied().unwrap_or(0.0) * b.get(k - j).copied().unwrap_or(0.0))
                .sum()
        })
        .collect()
}
fn pade(c: &[f64], k: usize) -> (Vec<f64>, Vec<f64>) {
    let mut a: Vec<Vec<f64>> = (0..k)
        .map(|i| {
            (0..=k)
                .map(|j| if j == k { -c[k + i + 1] } else { c[k + i - j] })
                .collect()
        })
        .collect();
    for i in 0..k {
        let pivot = (i..k)
            .max_by(|&j, &l| a[j][i].abs().total_cmp(&a[l][i].abs()))
            .unwrap();
        a.swap(i, pivot);
        let d = a[i][i];
        assert!(d.abs() > 1e-30);
        for value in &mut a[i][i..=k] {
            *value /= d;
        }
        let row = a[i].clone();
        for (l, r) in a.iter_mut().enumerate() {
            if l != i {
                let d = r[i];
                for j in i..=k {
                    r[j] -= d * row[j];
                }
            }
        }
    }
    let q: Vec<_> = std::iter::once(1.0).chain(a.iter().map(|r| r[k])).collect();
    let p = (0..=k)
        .map(|i| (0..=i).map(|j| q[j] * c[i - j]).sum())
        .collect();
    (p, q)
}
fn collapse() -> Vec<f64> {
    let mut c = vec![1.0];
    for n in 1..=16 {
        c.push(c[n - 1] * (n as f64 - 1.0 - 2.0 / 3.0) / n as f64);
    }
    c
}
#[test]
fn conformal_endpoint_negative_result() {
    let c = collapse();
    let u: Vec<_> = (0..=16)
        .map(|n| {
            if n == 0 {
                0.0
            } else {
                4.0 * n as f64 * (-1.0_f64).powi(n - 1)
            }
        })
        .collect();
    let mut power = vec![1.0];
    let mut d = vec![0.0; 17];
    for x in &c {
        for (j, y) in d.iter_mut().enumerate() {
            *y += x * power.get(j).copied().unwrap_or(0.0);
        }
        power = mul(&power, &u, 16);
    }
    let (p, q) = pade(&c, 8);
    for x in [0.5_f64, 0.8, 0.95, 0.99, 0.999] {
        let w = (1.0 - (1.0 - x).sqrt()) / (1.0 + (1.0 - x).sqrt());
        let exact = (1.0 - x).powf(2.0 / 3.0);
        let e = (eval(&p, x) / eval(&q, x) - exact).abs();
        assert!(e < (eval(&d, w) - exact).abs());
        if x >= 0.99 {
            assert!((eval(&d, w) - exact).abs() > (eval(&c, x) - exact).abs());
        }
    }
}
#[test]
fn conjugate_control_outside_disk() {
    let c: Vec<_> = collapse()
        .into_iter()
        .enumerate()
        .map(|(n, x)| 2.0 * x * (n as f64 * std::f64::consts::PI / 3.0).cos())
        .collect();
    let (p, q) = pade(&c, 8);
    for x in [0.5_f64, 0.9, 1.1, 1.5, 2.0, 3.0] {
        let re = 1.0 - x / 2.0;
        let im = -x * 3.0_f64.sqrt() / 2.0;
        let exact = 2.0 * re.hypot(im).powf(2.0 / 3.0) * (2.0 / 3.0 * im.atan2(re)).cos();
        assert!(eval(&q, x).abs() > 1e-8);
        assert!((eval(&p, x) / eval(&q, x) - exact).abs() < (eval(&c, x) - exact).abs());
    }
}
#[test]
fn entire_control() {
    let mut c = vec![1.0, 0.0];
    for n in 2..=16 {
        c.push(-c[n - 2] / (n * (n - 1)) as f64);
    }
    let (p, q) = pade(&c, 8);
    for x in [2.0_f64, 4.0, 8.0] {
        assert!((eval(&p, x) / eval(&q, x) - x.cos()).abs() < (eval(&c, x) - x.cos()).abs());
    }
}
