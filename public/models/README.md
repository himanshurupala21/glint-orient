# 3D Product Models (GLB / GLTF)

Place your CAD-exported toilet seat cover `.glb` or `.gltf` file inside this folder (for example: `public/models/toilet-seat-cover.glb`).

Then update `src/data/company.ts`:

```ts
heroModelUrl: "/models/toilet-seat-cover.glb",
showcaseModelUrl: "/models/toilet-seat-cover.glb",
```

While these fields are `null`, the site renders the built-in interactive procedural Three.js toilet seat cover assembly (wrap-over lid, ergonomic seat ring, soft-close stainless steel hinge barrels, silicone bumpers, and mounting kit).
