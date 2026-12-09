import Mathlib.Tactic.Ring
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Omega
import Mathlib.Data.Real.Basic

/-! Algebraic lemmas only: no analytic trajectory existence or minimal-order claims. -/
namespace Gravexa

section RingIdentities
variable {R : Type*} [CommRing R]

/-- Pairwise mass-weighted accelerations cancel in any scalar coordinate. -/
theorem pair_force_cancel (G mi mj d s : R) :
    mi * (G * mj * d * s) + mj * (-(G * mi * d * s)) = 0 := by
  ring

/-- All three pair forces cancel in the mass-weighted acceleration sum.
The edge factors include the displacement and inverse-distance power. -/
theorem three_body_force_cancel (G m1 m2 m3 f12 f13 f23 : R) :
    m1 * (G * (m2 * f12 + m3 * f13)) +
    m2 * (G * (-m1 * f12 + m3 * f23)) +
    m3 * (G * (-m1 * f13 - m2 * f23)) = 0 := by
  ring

/-- After substitution of u' = -u³h and q' = 2h, the formal
Leibniz derivative of u²q-1 factors by the constraint itself. -/
theorem lift_constraint_factor (u q h : R) :
    2 * u * (-u^3 * h) * q + u^2 * (2*h) =
      -2 * u^2 * h * (u^2 * q - 1) := by
  ring

theorem lift_constraint_zero (u q h : R) (hc : u^2*q = 1) :
    2 * u * (-u^3 * h) * q + u^2 * (2*h) = 0 := by
  rw [lift_constraint_factor, hc]
  ring

/-- Edge consistency is preserved at the acceleration level.
The edge labels are r2-r1, r3-r1, r3-r2 respectively. -/
theorem edge_acceleration_consistency (G m1 m2 m3 a b c : R) :
    (-G * (m1+m3)*b - G*m2*c - G*m2*a) -
    (-G * (m1+m2)*a + G*m3*c - G*m3*b) =
    G*m1*a - G*m1*b - G*(m2+m3)*c := by
  ring

/-- Algebraic product-rule step for the homothetic bracket.
Here x=1/s and the formal derivative with respect to s is
-x² times the derivative with respect to x. k+1 is the exponent
of the previous kick; k+4 is the new exponent. -/
theorem homothetic_bracket_step (lam c x : R) (k : ℕ) :
    -(x^2) * ((-lam * 2 * x) * (c * x^(k+1)) +
      (-lam * x^2) * (c * ((k : R)+1) * x^k)) =
      lam * ((k : R)+3) * c * x^(k+4) := by
  rw [show k+4 = (k+1)+3 by omega, pow_add x (k+1) 3]
  simp only [pow_succ]
  ring

end RingIdentities

/-- Coefficients of the scalar homothetic commutator sequence. -/
def kickCoeff (lam : ℝ) : ℕ → ℝ
  | 0 => -lam
  | n+1 => lam * (4 + 3 * (n : ℝ)) * kickCoeff lam n

theorem kickCoeff_ne_zero (lam : ℝ) (hl : 0 < lam) (n : ℕ) :
    kickCoeff lam n ≠ 0 := by
  induction n with
  | zero =>
    simp [kickCoeff, ne_of_gt hl]
  | succ n ih =>
    change lam * (4 + 3 * (n : ℝ)) * kickCoeff lam n ≠ 0
    exact mul_ne_zero (mul_ne_zero (ne_of_gt hl) (by positivity)) ih

end Gravexa

#print axioms Gravexa.pair_force_cancel
#print axioms Gravexa.three_body_force_cancel
#print axioms Gravexa.lift_constraint_factor
#print axioms Gravexa.lift_constraint_zero
#print axioms Gravexa.edge_acceleration_consistency
#print axioms Gravexa.homothetic_bracket_step
#print axioms Gravexa.kickCoeff_ne_zero
