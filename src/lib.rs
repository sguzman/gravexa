//! Local Newtonian Taylor coefficients in ordinary powers of time.
pub type Vec3 = [f64; 3];
pub type State = [Vec3; 3];

fn dot(a: Vec3, b: Vec3) -> f64 {
    a.into_iter().zip(b).map(|(x, y)| x * y).sum()
}

/// Returns coefficients indexed by degree then body then coordinate.
/// Finite f64 baseline; no global convergence or error guarantee.
pub fn coefficients(
    g: f64,
    masses: [f64; 3],
    positions: State,
    velocities: State,
    order: usize,
) -> Result<Vec<State>, &'static str> {
    if !g.is_finite()
        || g <= 0.0
        || masses.iter().any(|m| !m.is_finite() || *m <= 0.0)
        || positions.iter().flatten().any(|x| !x.is_finite())
        || velocities.iter().flatten().any(|x| !x.is_finite())
    {
        return Err("invalid initial data");
    }
    for i in 0..3 {
        for j in i + 1..3 {
            let d: Vec3 = std::array::from_fn(|k| positions[j][k] - positions[i][k]);
            let q = dot(d, d);
            if q <= 0.0 || !q.is_finite() {
                return Err("invalid initial separation");
            }
        }
    }
    let mut a = vec![[[0.0; 3]; 3]; order.checked_add(1).ok_or("order overflow")?];
    a[0] = positions;
    if order >= 1 {
        a[1] = velocities;
    }
    for n in 0..order.saturating_sub(1) {
        let mut acc = [[0.0; 3]; 3];
        for i in 0..3 {
            for j in i + 1..3 {
                let d: Vec<Vec3> = (0..=n)
                    .map(|k| std::array::from_fn(|c| a[k][j][c] - a[k][i][c]))
                    .collect();
                let q: Vec<f64> = (0..=n)
                    .map(|k| (0..=k).map(|l| dot(d[l], d[k - l])).sum())
                    .collect();
                let mut s = vec![0.0; n + 1];
                s[0] = q[0].powf(-1.5);
                for k in 1..=n {
                    s[k] = (1..=k)
                        .map(|l| (-(k as f64) - 0.5 * l as f64) * q[l] * s[k - l])
                        .sum::<f64>()
                        / (k as f64 * q[0]);
                }
                for c in 0..3 {
                    let f: f64 = (0..=n).map(|k| d[k][c] * s[n - k]).sum();
                    acc[i][c] += g * masses[j] * f;
                    acc[j][c] -= g * masses[i] * f;
                }
            }
        }
        let denom = (n as f64 + 1.0) * (n as f64 + 2.0);
        a[n + 2] = acc.map(|v| v.map(|x| x / denom));
        if a[n + 2].iter().flatten().any(|x| !x.is_finite()) {
            return Err("nonfinite coefficient");
        }
    }
    Ok(a)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn equilateral_circular_orbit() {
        let p = [
            [1.0, 0.0, 0.0],
            [-0.5, 3.0_f64.sqrt() / 2.0, 0.0],
            [-0.5, -3.0_f64.sqrt() / 2.0, 0.0],
        ];
        let omega = (1.0 / 3.0_f64.sqrt()).sqrt();
        let v = p.map(|r| [-omega * r[1], omega * r[0], 0.0]);
        let a = coefficients(1.0, [1.0; 3], p, v, 12).unwrap();
        let mut expected = p;
        for (n, actual) in a.iter().enumerate() {
            for (x, y) in actual.iter().flatten().zip(expected.iter().flatten()) {
                assert!((x - y).abs() < 1e-12, "degree {n}: {x} != {y}");
            }
            expected = expected.map(|r| {
                [
                    -omega * r[1] / (n + 1) as f64,
                    omega * r[0] / (n + 1) as f64,
                    0.0,
                ]
            });
        }
    }

    #[test]
    fn rejects_initial_collision() {
        assert!(coefficients(1.0, [1.0; 3], [[0.0; 3]; 3], [[0.0; 3]; 3], 0).is_err());
    }
}
