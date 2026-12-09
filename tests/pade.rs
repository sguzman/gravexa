fn eval(p: &[f64], x: f64) -> f64 {
    p.iter().rev().fold(0.0, |a, b| a * x + b)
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
        assert!(d != 0.0);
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

#[test]
fn collapse_equal_budget() {
    let mut c = vec![1.0];
    for n in 1..=16 {
        c.push(c[n - 1] * (n as f64 - 1.0 - 2.0 / 3.0) / n as f64);
    }
    for k in [2, 4, 6, 8] {
        let (p, q) = pade(&c, k);
        for x in [0.5_f64, 0.8, 0.95, 0.99] {
            let exact = (1.0 - x).powf(2.0 / 3.0);
            let denominator = eval(&q, x);
            assert!(denominator.abs() > 1e-8);
            assert!(
                (eval(&p, x) / denominator - exact).abs() < (eval(&c[..=2 * k], x) - exact).abs()
            );
        }
    }
}
