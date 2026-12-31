# Mathematical model | v0.1.0

## Boundaries
Steady incompressible, low-viscosity liquid; one centrifugal pump in a passive single path between large open vessels; negligible boundary velocities, equal surface pressures; z ≥ 0, no reverse-flow model, fixed hydraulic resistance for a given slider position. No unsteady dynamics, pump degradation, parallel pumps, cavitation, motor or pressure ratings. Animated dashes convey direction and relative flow, not fluid velocity or transient physics. Waterlike density varies with other properties held fixed; this is a sensitivity exercise, not a fluid-property database.

## Equations and symbols
Mechanical energy equation: H_p = (z₂−z₁)+(p₂−p₁)/(ρg)+(v₂²−v₁²)/(2g)+h_L. Here H_p is total differential head across the pump, not the discharge gauge pressure. For a single diameter and fixed Darcy f and loss coefficients ζ: h_L=(fL/D+Σζ)(Q/A)²/(2g). A=πD²/4; K=(fL/D+Σζ)/(2gA²) [s²/m⁵]. For multiple diameters, sum segment losses using their own velocity heads. For the open vessels H_s=z+KQ². z in m, p Pa, v m/s, Q m³/s, ρ kg/m³, g=9.80665 m/s². The reference losses L_p and L_v are in m at q=60 m³/h, not dimensionless valve coefficients or percentages. K=(L_p+L_v)/(60/3600)². [S01,S05]

Generic pump curve H₀(Q)=a₀−bQ−aQ², a₀ m, b s/m², a s²/m⁵. For fixed diameter and speed ratio r=n/n₀, H_p(Q,r)=r²H₀(Q/r)=r²a₀−rbQ−aQ². At corresponding points Q scales with r, head with r², shaft power with r³ only for constant efficiency and density; actual duty is re-solved. [S04,S11]

A01: synthetic teaching curve a₀=42 m, b=0, a=38,880 s²/m⁵ (equivalent to 0.003 when q is in m³/h), n₀=1450 rpm, Qmax=100/3600 m³/s at reference speed. Domain 0≤Q≤rQmax; the endpoint is NOT a real AOR, BEP or limit. A declining curve and nonnegative K give a unique positive intersection if bracketed. Bisection on H_p−H_s over [0,rQmax] for 80 iterations; double precision. If gap at zero ≤0, no positive forward root; if gap at endpoint >0, no supported intersection. Invalid nonfinite or out-of-range lab values return invalid. No extrapolation. Bisection verified against closed form in 300 random scenarios (1e-8 m³/h Q, 1e-9 m head/residual, 1e-6 W power). Generic solver uses finite physically signed parameters and requires positive quadratic coefficient; reference cases within bounds.

Hydraulic power P_h=ρgQH_p (W); shaft power P_h/η_p only when positive valid pump efficiency is known; no efficiency curve, shaft or electrical power is computed. ρgH_p shown as pressure equivalent in kPa, not necessarily actual differential pressure. [S03,S04,S09]

## Input bounds (pedagogical only)
| Input | Min | Default | Max | Step |
|---|---:|---:|---:|---:|
| Speed % of 1450 rpm |60|100|110|1|
| Elevation m |0|12|48|1|
| Pipe loss m at 60 m³/h |2|12|35|1|
| Added valve loss m at 60 m³/h |0|4|30|1|
| Density kg/m³ |950|998|1050|1|

Endpoint warning q/(100r)<0.15 or >0.90 is arbitrary educational domain proximity only. No numeric POR/AOR is claimed. All operating conditions require separate real-equipment verification. Comparison at common target 50 m³/h uses 100% speed with calculated throttle loss vs reduced speed with zero additional valve loss. Hydraulic power only.

Conversions: 1 ft=0.3048 m; 1 US gallon=0.003785411784 m³; 1 ft³/s=0.028316846592 m³/s; q [m³/h]=3600Q. Reference-case tolerances account for rounded source coefficients. External examples test equation implementation and unit conversion, not empirical validation of the synthetic pump. Independent human review required.
