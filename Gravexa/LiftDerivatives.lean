import Mathlib
import Gravexa.Algebra

namespace Gravexa

/-! Derivative identities supporting the polynomial lift and its first-order
variation. These are local scalar lemmas, not an analytic jet-map theorem. -/

/-- Multiplication of the value/tangent pairs is the actual scalar product rule. -/
theorem dual_product_rule (a b : ℝ → ℝ) (t da db : ℝ)
    (ha : HasDerivAt a da t) (hb : HasDerivAt b db t) :
    HasDerivAt (fun x => a x * b x) (da * b t + a t * db) t := by
  convert ha.mul hb using 1 <;> ring

/-- The constraint's tangent equation uniquely determines the inverse-distance
variation, without assuming a derivative formula for a square-root branch. -/
theorem inverse_distance_tangent (u q du dq : ℝ)
    (hc : u^2 * q = 1)
    (ht : 2*u*du*q + u^2*dq = 0) :
    du = -u^3*dq/2 := by
  have h : 2*du + u^3*dq = 0 := by
    linear_combination u * ht - (2*du) * hc
  linear_combination (1/2 : ℝ) * h

/-- If the inverse-distance constraint holds identically, the actual
scalar derivatives satisfy the same initialization as the dual recurrence. -/
theorem inverse_distance_derivative (u q : ℝ → ℝ) (t du dq : ℝ)
    (hu : HasDerivAt u du t) (hq : HasDerivAt q dq t)
    (hc : ∀ x : ℝ, u x ^ 2 * q x = 1) :
    du = -(u t)^3*dq/2 := by
  apply inverse_distance_tangent (u t) (q t) du dq (hc t)
  have hp : HasDerivAt (fun x => u x ^ 2 * q x)
      (2*u t*du*q t + (u t)^2*dq) t := by
    convert (hu.pow 2).mul hq using 1 <;> norm_num <;> ring
  have he : (fun x => u x ^ 2 * q x) = (fun _ : ℝ => (1 : ℝ)) :=
    funext hc
  rw [he] at hp
  exact hp.unique (hasDerivAt_const t (1 : ℝ))

/-- Force product differentiation for one scalar displacement coordinate. -/
theorem lifted_force_derivative (d u : ℝ → ℝ) (t dd du : ℝ)
    (hd : HasDerivAt d dd t) (hu : HasDerivAt u du t) :
    HasDerivAt (fun x => d x * u x ^ 3)
      (dd * (u t)^3 + 3*d t*(u t)^2*du) t := by
  convert hd.mul (hu.pow 3) using 1 <;> norm_num <;> ring

/-- The time derivative of the polynomial constraint has the factored form
used in the lifted gravitational system. -/
theorem lifted_constraint_derivative (u q : ℝ → ℝ) (t h : ℝ)
    (hu : HasDerivAt u (-(u t)^3*h) t)
    (hq : HasDerivAt q (2*h) t) :
    HasDerivAt (fun x => u x ^ 2 * q x - 1)
      (-2*(u t)^2*h*((u t)^2*q t-1)) t := by
  have hp : HasDerivAt (fun x => u x ^ 2 * q x - 1)
      (2*u t*(-(u t)^3*h)*q t + (u t)^2*(2*h)) t := by
    convert ((hu.pow 2).mul hq).sub_const 1 using 1 <;> norm_num <;> ring
  rw [lift_constraint_factor] at hp
  exact hp

end Gravexa

#print axioms Gravexa.dual_product_rule
#print axioms Gravexa.inverse_distance_tangent
#print axioms Gravexa.inverse_distance_derivative
#print axioms Gravexa.lifted_force_derivative
#print axioms Gravexa.lifted_constraint_derivative
