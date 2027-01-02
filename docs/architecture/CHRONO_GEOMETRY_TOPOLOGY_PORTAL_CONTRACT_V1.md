# CHRONO_GEOMETRY_TOPOLOGY_PORTAL_CONTRACT_V1

- Status: micro-level domain contract candidate
- Version: 1.0.0-draft
- Source lineage: existing TOROIDAL_GIZMO_PORTAL_MATH_AND_STAGE_MINIGAMES_V1
- Checkpoint: CHRONO_GEOMETRY_PORTAL_CP01

## 1. Scope

Define the engine-neutral mathematical boundary for geometric worlds, toroidal surfaces, local surface coordinates, and portal transport. The torus is an important Chrono world primitive, not a requirement that every project use a torus.

## 2. Coordinate domains

Keep these coordinate domains separate:
- **Surface parameter space**: `(u,v)` angular coordinates on a surface.
- **World-local space**: 3D coordinates relative to one world package.
- **Runtime space**: coordinates required by the selected engine/renderer.
- **View space**: camera-relative presentation coordinates.

Conversions must be explicit and versioned. Camera transforms must not rewrite world or physics coordinates.

## 3. Ring-torus parameterization

For a standard ring torus with major radius `R` and minor radius `r`, where `R > r > 0`:

```text
P(u,v) = (
  (R + r*cos(v))*cos(u),
  (R + r*cos(v))*sin(u),
  r*sin(v)
)
```

- `u`: major angle around the torus centerline.
- `v`: minor angle around the tube cross-section.
- Both angles are in radians.
- Both are periodic over `[0, 2π)`.
- `R` and `r` use the world package's declared length unit; the physics adapter converts to SI if required.

This local formula follows the existing Chrono torus design. The torus-local Z axis is the tube's vertical component in this formula. A runtime adapter may map the torus-local basis into another engine's world-up convention.

## 4. Tangent basis and normal

Partial derivatives:

```text
Pu = (-(R+r*cos(v))*sin(u),
       (R+r*cos(v))*cos(u),
       0)

Pv = (-r*sin(v)*cos(u),
      -r*sin(v)*sin(u),
       r*cos(v))
```

The normalized tangent directions are:
`Tu = normalize(Pu)` and `Tv = normalize(Pv)`.

The surface normal is computed from the normalized cross product of the tangents. Its sign/orientation must be declared by the surface convention and tested; do not infer inward/outward orientation from an engine's mesh winding.

The local surface frame is:
`B(u,v) = [Tu, Tv, N]`.

Degenerate/invalid inputs (non-finite values, non-positive radii, `R <= r` for this ring-torus profile) must be rejected before geometry generation.

## 5. World mapping

The world transform maps torus-local points into the world-local frame:

`P_world = T_world_from_torus * P_torus`

The transform contract must specify:
- handedness;
- up-axis mapping;
- translation and orientation;
- scale policy;
- unit conversion;
- version.

Non-uniform scale is prohibited for physics-bearing torus geometry unless a separately reviewed geometry/physics adapter proves its consequences. Visual-only scale must not silently affect collision or portal calculations.

## 6. Portal pair contract

A portal pair references:
- entry surface ID and parameter coordinates;
- exit surface ID and parameter coordinates;
- entry and exit basis;
- orientation mapping;
- speed policy;
- safe exit offset policy;
- cooldown/retrigger policy;
- collision/clearance profile.

The portal transform maps an incoming vector from the entry basis to the exit basis:

`v_out = B_exit * Q * transpose(B_entry) * v_in`

Where:
- `B_entry` and `B_exit` are orthonormal local bases;
- `Q` is an explicitly declared orientation mapping;
- `v_in` and `v_out` are expressed in the same declared units.

Do not hardcode a universal `Q` without validating portal facing, entry direction, and exit direction. The mapping must be tested for position, velocity, and orientation continuity.

Default speed policy is PRESERVE_MAGNITUDE. Intentional scaling/boosting requires an explicit profile with bounds and a visible gameplay reason. No silent energy creation.

## 7. Exit placement and crossing

A valid crossing requires:
1. object is enabled for portal transport;
2. object crosses the entry plane in the allowed direction;
3. intersection point is inside the aperture with clearance;
4. portal pair is active and compatible with object class;
5. cooldown/retrigger conditions pass;
6. exit placement is collision-free.

The exit point is offset along the declared exit normal by a positive safe offset `epsilon`. Its numeric value is a physics-adapter parameter, not a global magic constant.

The transport transaction must not leave the object duplicated, lost, or intersecting the exit surface. On failure, preserve the last safe state and emit a typed portal failure event.

## 8. Topology and route identity

A portal is a connection between surface regions, not merely a visual ring. The world graph records:
- region IDs;
- boundary/surface IDs;
- directed or bidirectional edge;
- traversal requirements;
- destination mapping;
- visibility/knowledge state;
- activation state.

A route can be topologically connected even when its visual embedding is non-Euclidean. Navigation, rendering, collision, and route reasoning must share the same declared connection identity.

## 9. Required tests

- analytic point evaluation against reference values;
- periodicity at `u=0/2π` and `v=0/2π`;
- tangent orthogonality and normal magnitude;
- invalid radii and non-finite input rejection;
- coordinate-frame round trip;
- portal position mapping;
- velocity magnitude preservation by default;
- orientation mapping at multiple entry angles;
- safe exit clearance;
- collision/retrigger stress;
- route graph reachability;
- render/camera changes leave portal physics unchanged.

## 10. Open decisions

- canonical world handedness and engine adapter;
- exact length unit and 20x20x20 cell scale;
- torus surface orientation convention;
- portal aperture shape and collision clearance;
- gravity-field behavior across portals;
- whether non-ring torus profiles or other manifolds are required in the first factory release.
