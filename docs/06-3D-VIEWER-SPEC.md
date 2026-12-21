# 06 - 3D phone viewer (spec)

## Goal
On a device page, the user sees the phone in 3D, rotates it, switches between the real colors (the model color changes), and views internals (chipset such as Snapdragon, RAM, battery, cameras) with labels based on the device data.

## Stack
- three.js with @react-three/fiber and drei. GLB assets. Client-only component, lazy-loaded on device pages.
- Fallback: poster image + full specs table if WebGL is unavailable or the user prefers reduced motion.

## Asset strategy (the real bottleneck)
1. Default: parametric phone generated from device data (height, width, thickness, corner radius, camera module layout preset, button positions). Covers many phones cheaply and legally.
2. Top devices: licensed or commissioned GLB models with a contract.
3. CC-licensed models only with license recorded in `models3d`.
4. Never ship manufacturer CAD/renders without permission.

## GLB requirements
- Draco or Meshopt compression, KTX2 textures. Budget: <= 3 MB target on mobile, 8 MB hard cap.
- Node/material naming: `Body`, `Frame`, `Glass_Back`, `Camera_Module`, `Screen`, `Buttons`; internals: `Internal_SoC`, `Internal_Battery`, `Internal_Cameras`, `Internal_Board`.

## Colors
- Source: `device_variants` (hex, finish, optional texture).
- Swap material params on `Body`, `Frame`, `Glass_Back` (color, roughness, metalness). 300 ms transition.
- Shareable link: `?color=<slug>`. Swatches are real buttons with names (accessible).

## Internals (exploded view)
- Toggle "Show internals": parts separate along an axis; hotspots show real data: chipset name and process, RAM, battery mAh, camera sensors.
- Label it "Illustrative layout, not the actual board design" unless real teardown data is licensed.

## Interaction
- Orbit rotate, pinch/scroll zoom with limits, idle auto-rotate (disabled with reduced motion), reset button, tap hotspot for a spec card.

## Performance
- Lazy load on visibility, cap device pixel ratio at 2, pause rendering when off screen, preload poster, show skeleton.
- Core Web Vitals on device pages must not regress because of the viewer.

## Accessibility
- The specs table is always visible and complete. Keyboard controls for rotate/zoom/color. Text alternative describes the device.

## Native apps later
- Reuse GLB. Evaluate Filament/SceneView on Android and RealityKit/SceneKit on iOS.

## Acceptance (Phase 3)
- Opens fast on a mid-range phone, switches colors, shows internals with correct data, falls back gracefully, passes keyboard test.
