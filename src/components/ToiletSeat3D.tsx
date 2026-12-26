"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export type SeatFinish = "gloss-white" | "matte-charcoal" | "warm-beige";
export type CameraPreset = "hero" | "front" | "top" | "side" | "hinge";

export interface ToiletSeat3DProps {
  /** Path to optional GLB/GLTF model in /public/models/ */
  modelUrl?: string | null;
  /** Render interactive OrbitControls & preset camera transitions */
  interactive?: boolean;
  /** Finish colourway for procedural model */
  finish?: SeatFinish;
  /** 0 = closed, 1 = fully opened (~102°) */
  lidOpen?: number;
  /** 0 = assembled, 1 = exploded view showing sub-assemblies */
  exploded?: number;
  /** Slow continuous rotation when not dragging */
  autoRotate?: boolean;
  /** Enable subtle floating drift and mouse tilt (ideal for hero) */
  heroMode?: boolean;
  /** Scroll progress 0..1 passed from Hero GSAP ScrollTrigger */
  scrollProgress?: number;
  /** Active camera preset for showcase */
  cameraPreset?: CameraPreset;
  /** Imperative zoom trigger delta */
  zoomSignal?: { id: number; delta: number } | null;
  className?: string;
}

const FINISH_CONFIG: Record<
  SeatFinish,
  { color: string; roughness: number; clearcoat: number; clearcoatRoughness: number; metalColor: string }
> = {
  "gloss-white": {
    color: "#F7F6F2",
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    metalColor: "#CFD3D8",
  },
  "matte-charcoal": {
    color: "#222221",
    roughness: 0.48,
    clearcoat: 0.14,
    clearcoatRoughness: 0.35,
    metalColor: "#5C5F63",
  },
  "warm-beige": {
    color: "#D8C6AA",
    roughness: 0.24,
    clearcoat: 0.72,
    clearcoatRoughness: 0.14,
    metalColor: "#B7ACA0",
  },
};

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { pos: [3.2, 2.35, 3.6], target: [0, 0.05, 0] },
  front: { pos: [0, 1.35, 4.7], target: [0, 0.05, 0] },
  top: { pos: [0, 4.9, 0.55], target: [0, 0, 0] },
  side: { pos: [4.65, 0.9, 0.15], target: [0, 0.1, -0.05] },
  hinge: { pos: [1.55, 0.95, -2.15], target: [0, 0.14, -1.05] },
};

/**
 * Generates an architectural European slim D-shape / oval toilet seat outer contour
 * oriented in the XY plane (X = width, Y = length where -Y is rear hinge side, +Y is front).
 */
function buildOuterPath(width: number, length: number, rearFlat = 0.74): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const rearY = -length / 2;
  const frontY = length / 2;

  // Rear straight-ish shoulder curving softly to the side walls
  s.moveTo(-hw * rearFlat, rearY);
  s.lineTo(hw * rearFlat, rearY);

  // Rear-right corner into side
  s.bezierCurveTo(
    hw * 0.95,
    rearY,
    hw,
    rearY + length * 0.14,
    hw,
    rearY + length * 0.36
  );

  // Side wall sweeping smoothly into rounded front curve
  s.bezierCurveTo(
    hw,
    rearY + length * 0.78,
    hw * 0.68,
    frontY,
    0,
    frontY
  );

  // Front curve back down left side
  s.bezierCurveTo(
    -hw * 0.68,
    frontY,
    -hw,
    rearY + length * 0.78,
    -hw,
    rearY + length * 0.36
  );

  // Left rear corner back to start
  s.bezierCurveTo(
    -hw,
    rearY + length * 0.14,
    -hw * 0.95,
    rearY,
    -hw * rearFlat,
    rearY
  );

  return s;
}

/**
 * Inner ergonomic aperture path for the seat ring.
 */
function buildInnerHolePath(width: number, length: number, yOffset: number): THREE.Path {
  const p = new THREE.Path();
  const hw = width / 2;
  const hl = length / 2;

  p.moveTo(0, yOffset - hl);
  p.bezierCurveTo(
    hw * 0.72,
    yOffset - hl,
    hw,
    yOffset - hl * 0.56,
    hw,
    yOffset - hl * 0.04
  );
  p.bezierCurveTo(
    hw,
    yOffset + hl * 0.58,
    hw * 0.66,
    yOffset + hl,
    0,
    yOffset + hl
  );
  p.bezierCurveTo(
    -hw * 0.66,
    yOffset + hl,
    -hw,
    yOffset + hl * 0.58,
    -hw,
    yOffset - hl * 0.04
  );
  p.bezierCurveTo(
    -hw,
    yOffset - hl * 0.56,
    -hw * 0.72,
    yOffset - hl,
    0,
    yOffset - hl
  );

  return p;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function GltfSeatModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);
  return <primitive object={cloned} />;
}

/**
 * Procedural industrial toilet seat cover assembly with accurate lid, ergonomic seat ring,
 * brushed stainless steel soft-close hinge barrels, mounting plates, bolts, and silicone bumpers.
 */
function ProceduralToiletSeat({
  finish = "gloss-white",
  lidOpen = 0,
  exploded = 0,
  heroMode = false,
  scrollProgress = 0,
  autoRotate = false,
}: {
  finish: SeatFinish;
  lidOpen: number;
  exploded: number;
  heroMode: boolean;
  scrollProgress: number;
  autoRotate: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const lidPivotRef = useRef<THREE.Group>(null);
  const lidMeshGroupRef = useRef<THREE.Group>(null);
  const ringGroupRef = useRef<THREE.Group>(null);
  const hingeGroupRef = useRef<THREE.Group>(null);
  const mountGroupRef = useRef<THREE.Group>(null);
  const bumpersGroupRef = useRef<THREE.Group>(null);

  const smoothState = useRef({
    lid: lidOpen,
    exp: exploded,
    rotY: -0.45,
    pointerX: 0,
    pointerY: 0,
  });

  const cfg = FINISH_CONFIG[finish];

  // Build beveled geometries once
  const geometries = useMemo(() => {
    // 1. Wrap-over precision lid (extruded in XY, rotated -PI/2 around X so front points +Z)
    const lidShape = buildOuterPath(1.94, 2.38, 0.72);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.095,
      bevelEnabled: true,
      bevelThickness: 0.036,
      bevelSize: 0.032,
      bevelSegments: 8,
      curveSegments: 64,
    });
    // Shift lid so rear hinge axis sits at Z = 0 inside lidPivot
    lidGeo.rotateX(Math.PI / 2); // Shape +Y maps to +Z, extrusion depth maps to -Y
    lidGeo.translate(0, 0.095, 1.19);
    lidGeo.computeVertexNormals();

    // Subtle recessed crown lip on underside of lid for visual realism
    const lidRimShape = buildOuterPath(1.86, 2.26, 0.7);
    const lidRimHole = buildOuterPath(1.72, 2.1, 0.68);
    lidRimShape.holes.push(new THREE.Path(lidRimHole.getPoints(64)));
    const lidRimGeo = new THREE.ExtrudeGeometry(lidRimShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 3,
      curveSegments: 48,
    });
    lidRimGeo.rotateX(Math.PI / 2);
    lidRimGeo.translate(0, 0.004, 1.19);
    lidRimGeo.computeVertexNormals();

    // 2. Ergonomic contoured seat ring
    const ringShape = buildOuterPath(1.88, 2.32, 0.72);
    ringShape.holes.push(buildInnerHolePath(1.16, 1.44, 0.14));
    const ringGeo = new THREE.ExtrudeGeometry(ringShape, {
      depth: 0.088,
      bevelEnabled: true,
      bevelThickness: 0.042,
      bevelSize: 0.036,
      bevelSegments: 9,
      curveSegments: 64,
    });
    ringGeo.rotateX(Math.PI / 2);
    ringGeo.translate(0, 0.045, 0.02);
    ringGeo.computeVertexNormals();

    // 3. Rear hinge bridge bar sculpted under the rear edge
    const bridgeGeo = new THREE.BoxGeometry(1.18, 0.06, 0.16);

    return { lidGeo, lidRimGeo, ringGeo, bridgeGeo };
  }, []);

  useEffect(() => {
    return () => {
      geometries.lidGeo.dispose();
      geometries.lidRimGeo.dispose();
      geometries.ringGeo.dispose();
      geometries.bridgeGeo.dispose();
    };
  }, [geometries]);

  // Materials
  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        roughness: cfg.roughness,
        metalness: 0.02,
        clearcoat: cfg.clearcoat,
        clearcoatRoughness: cfg.clearcoatRoughness,
        reflectivity: 0.9,
      }),
    [cfg.color, cfg.roughness, cfg.clearcoat, cfg.clearcoatRoughness]
  );

  const metalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: cfg.metalColor,
        metalness: 0.92,
        roughness: 0.22,
      }),
    [cfg.metalColor]
  );

  const brushedDarkMetal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#3F4145",
        metalness: 0.85,
        roughness: 0.34,
      }),
    []
  );

  const siliconeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#A4A5A0",
        metalness: 0.0,
        roughness: 0.72,
      }),
    []
  );

  const accentRingMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E76F36",
        metalness: 0.15,
        roughness: 0.32,
      }),
    []
  );

  useEffect(() => {
    return () => {
      bodyMaterial.dispose();
      metalMaterial.dispose();
      brushedDarkMetal.dispose();
      siliconeMaterial.dispose();
      accentRingMaterial.dispose();
    };
  }, [
    bodyMaterial,
    metalMaterial,
    brushedDarkMetal,
    siliconeMaterial,
    accentRingMaterial,
  ]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    // Smoothly interpolate lid open angle & exploded offset
    const targetLid = heroMode
      ? Math.max(lidOpen, scrollProgress * 0.65)
      : lidOpen;
    smoothState.current.lid = THREE.MathUtils.lerp(
      smoothState.current.lid,
      targetLid,
      1 - Math.exp(-5.5 * dt)
    );
    smoothState.current.exp = THREE.MathUtils.lerp(
      smoothState.current.exp,
      exploded,
      1 - Math.exp(-5.5 * dt)
    );

    const exp = smoothState.current.exp;
    const lidFactor = smoothState.current.lid;

    if (lidPivotRef.current) {
      // Negative X rotation lifts the front (+Z) upwards smoothly
      lidPivotRef.current.rotation.x = -lidFactor * 1.62;
    }

    if (lidMeshGroupRef.current) {
      lidMeshGroupRef.current.position.y = THREE.MathUtils.lerp(
        0.145,
        0.145 + exp * 0.95,
        1
      );
    }

    if (ringGroupRef.current) {
      ringGroupRef.current.position.y = exp * 0.12;
    }

    if (hingeGroupRef.current) {
      hingeGroupRef.current.position.y = 0.06 + exp * 0.48;
      hingeGroupRef.current.position.z = -1.04 - exp * 0.42;
    }

    if (bumpersGroupRef.current) {
      bumpersGroupRef.current.position.y = -0.095 - exp * 0.34;
    }

    if (mountGroupRef.current) {
      mountGroupRef.current.position.y = -0.08 - exp * 0.68;
      mountGroupRef.current.position.z = -1.04 - exp * 0.42;
    }

    if (rootRef.current) {
      if (heroMode) {
        smoothState.current.pointerX = THREE.MathUtils.lerp(
          smoothState.current.pointerX,
          state.pointer.x,
          1 - Math.exp(-3.5 * dt)
        );
        smoothState.current.pointerY = THREE.MathUtils.lerp(
          smoothState.current.pointerY,
          state.pointer.y,
          1 - Math.exp(-3.5 * dt)
        );
        rootRef.current.position.y =
          Math.sin(t * 0.85) * 0.075 - scrollProgress * 0.25;
        rootRef.current.rotation.y =
          -0.48 +
          Math.sin(t * 0.32) * 0.22 +
          scrollProgress * 0.72 +
          smoothState.current.pointerX * 0.22;
        rootRef.current.rotation.x =
          0.12 +
          Math.cos(t * 0.55) * 0.03 -
          smoothState.current.pointerY * 0.14 -
          scrollProgress * 0.12;
        const sc = 1.08 + scrollProgress * 0.14;
        rootRef.current.scale.setScalar(sc);
      } else if (autoRotate) {
        smoothState.current.rotY += dt * 0.18;
        rootRef.current.rotation.y = smoothState.current.rotY;
      }
    }
  });

  const hingeXPositions = [-0.48, 0.48];
  const bumperCoords: [number, number][] = [
    [-0.71, -0.34],
    [0.71, -0.34],
    [-0.63, 0.64],
    [0.63, 0.64],
  ];

  return (
    <group ref={rootRef} position={[0, 0.02, 0]} scale={1.06}>
      {/* --- LID SUB-ASSEMBLY (pivots cleanly at rear hinge axis z = -1.04) --- */}
      <group ref={lidMeshGroupRef} position={[0, 0.145, -1.04]}>
        <group ref={lidPivotRef}>
          <mesh
            geometry={geometries.lidGeo}
            material={bodyMaterial}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={geometries.lidRimGeo}
            material={bodyMaterial}
            castShadow
          />
          {/* Subtle rear hinge recess caps attached to lid */}
          {hingeXPositions.map((hx) => (
            <mesh
              key={`lid-arm-${hx}`}
              position={[hx, 0.015, 0.06]}
              rotation={[0, 0, Math.PI / 2]}
              material={metalMaterial}
              castShadow
            >
              <cylinderGeometry args={[0.056, 0.056, 0.14, 28]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* --- ERGONOMIC SEAT RING SUB-ASSEMBLY --- */}
      <group ref={ringGroupRef}>
        <mesh
          geometry={geometries.ringGeo}
          material={bodyMaterial}
          castShadow
          receiveShadow
        />
      </group>

      {/* --- SILICONE STABILITY BUMPERS --- */}
      <group ref={bumpersGroupRef} position={[0, -0.095, 0]}>
        {bumperCoords.map(([bx, bz], idx) => (
          <mesh
            key={`bumper-${idx}`}
            position={[bx, 0, bz]}
            scale={[0.85, 0.45, 1.45]}
            material={siliconeMaterial}
            castShadow
          >
            <cylinderGeometry args={[0.052, 0.062, 0.085, 24]} />
          </mesh>
        ))}
      </group>

      {/* --- SOFT-CLOSE STAINLESS HINGE ASSEMBLY --- */}
      <group ref={hingeGroupRef} position={[0, 0.06, -1.04]}>
        {/* Precision rear connecting steel bridge */}
        <mesh
          position={[0, 0.02, -0.02]}
          rotation={[0, 0, Math.PI / 2]}
          material={metalMaterial}
          castShadow
        >
          <cylinderGeometry args={[0.026, 0.026, 1.12, 24]} />
        </mesh>

        {hingeXPositions.map((hx) => (
          <group key={`hinge-${hx}`} position={[hx, 0, 0]}>
            {/* Main soft-close damper barrel */}
            <mesh
              position={[0, 0.025, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={metalMaterial}
              castShadow
            >
              <cylinderGeometry args={[0.072, 0.072, 0.24, 36]} />
            </mesh>

            {/* Inner dark chamfered collar ring */}
            <mesh
              position={[hx < 0 ? 0.125 : -0.125, 0.025, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={brushedDarkMetal}
            >
              <cylinderGeometry args={[0.062, 0.062, 0.022, 32]} />
            </mesh>

            {/* Subtle signature orange tolerance ring (ultra restrained industrial detail) */}
            <mesh
              position={[hx < 0 ? -0.123 : 0.123, 0.025, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={accentRingMaterial}
            >
              <cylinderGeometry args={[0.066, 0.066, 0.012, 32]} />
            </mesh>

            {/* Brushed vertical mounting riser post */}
            <mesh
              position={[0, -0.055, 0]}
              material={metalMaterial}
              castShadow
            >
              <cylinderGeometry args={[0.048, 0.056, 0.11, 28]} />
            </mesh>

            {/* Wide round stainless escutcheon cap */}
            <mesh
              position={[0, -0.11, 0]}
              material={metalMaterial}
              castShadow
              receiveShadow
            >
              <cylinderGeometry args={[0.145, 0.155, 0.028, 40]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* --- MOUNTING HARDWARE KIT (bolts, gaskets, anchors for exploded view) --- */}
      <group ref={mountGroupRef} position={[0, -0.08, -1.04]}>
        {hingeXPositions.map((hx) => (
          <group key={`mount-${hx}`} position={[hx, 0, 0]}>
            {/* Silicone gasket washer */}
            <mesh position={[0, 0, 0]} material={siliconeMaterial}>
              <cylinderGeometry args={[0.135, 0.135, 0.016, 36]} />
            </mesh>
            {/* Threaded steel mounting bolt */}
            <mesh position={[0, -0.22, 0]} material={brushedDarkMetal}>
              <cylinderGeometry args={[0.026, 0.026, 0.42, 20]} />
            </mesh>
            {/* Expanding anchor sleeve */}
            <mesh position={[0, -0.34, 0]} material={siliconeMaterial}>
              <cylinderGeometry args={[0.052, 0.044, 0.14, 24]} />
            </mesh>
            {/* Bottom stainless flange nut */}
            <mesh position={[0, -0.44, 0]} material={metalMaterial}>
              <cylinderGeometry args={[0.068, 0.068, 0.04, 6]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function CameraController({
  preset,
  zoomSignal,
  interactive,
}: {
  preset: CameraPreset;
  zoomSignal?: { id: number; delta: number } | null;
  interactive: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const animatingRef = useRef(false);
  const targetPos = useRef(new THREE.Vector3(...CAMERA_PRESETS[preset].pos));
  const targetLook = useRef(new THREE.Vector3(...CAMERA_PRESETS[preset].target));
  const lastZoomId = useRef<number | null>(null);

  useEffect(() => {
    const p = CAMERA_PRESETS[preset];
    targetPos.current.set(...p.pos);
    targetLook.current.set(...p.target);
    animatingRef.current = true;
  }, [preset]);

  useEffect(() => {
    if (!zoomSignal || zoomSignal.id === lastZoomId.current) return;
    lastZoomId.current = zoomSignal.id;
    const look = controlsRef.current?.target ?? new THREE.Vector3(0, 0, 0);
    const dir = new THREE.Vector3().subVectors(camera.position, look);
    const len = THREE.MathUtils.clamp(dir.length() + zoomSignal.delta, 2.2, 7.2);
    dir.normalize().multiplyScalar(len);
    targetPos.current.copy(look).add(dir);
    targetLook.current.copy(look);
    animatingRef.current = true;
  }, [zoomSignal, camera]);

  useFrame((_, rawDelta) => {
    if (!animatingRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const alpha = 1 - Math.exp(-5.5 * dt);
    camera.position.lerp(targetPos.current, alpha);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook.current, alpha);
      controlsRef.current.update();
    } else {
      camera.lookAt(targetLook.current);
    }

    if (camera.position.distanceTo(targetPos.current) < 0.025) {
      animatingRef.current = false;
    }
  });

  if (!interactive) return null;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.06}
      minDistance={2.2}
      maxDistance={7.2}
      maxPolarAngle={Math.PI * 0.88}
      onStart={() => {
        animatingRef.current = false;
      }}
    />
  );
}

export default function ToiletSeat3D({
  modelUrl = null,
  interactive = false,
  finish = "gloss-white",
  lidOpen = 0,
  exploded = 0,
  autoRotate = false,
  heroMode = false,
  scrollProgress = 0,
  cameraPreset = "hero",
  zoomSignal = null,
  className = "",
}: ToiletSeat3DProps) {
  const procedural = (
    <ProceduralToiletSeat
      finish={finish}
      lidOpen={lidOpen}
      exploded={exploded}
      heroMode={heroMode}
      scrollProgress={scrollProgress}
      autoRotate={autoRotate}
    />
  );

  return (
    <div className={`relative h-full w-full ${className}`}>
      <Canvas
        shadows="percentage"
        dpr={[1, 1.5]}
        camera={{
          position: CAMERA_PRESETS[cameraPreset].pos,
          fov: heroMode ? 33 : 36,
          near: 0.1,
          far: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        {/* Studio lighting rig */}
        <ambientLight intensity={0.48} color="#FAF8F3" />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.75}
          color="#FFFFFF"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={1}
          shadow-camera-far={22}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
          shadow-bias={-0.0005}
        />
        <directionalLight
          position={[-5, 3, -4]}
          intensity={0.75}
          color="#F3ECE0"
        />
        <directionalLight
          position={[0, -2, 4]}
          intensity={0.35}
          color="#E7E4DD"
        />

        {/* Local procedural studio softbox reflections (zero external HDR fetch) */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFFFFF"
            position={[0, 7, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 6, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#FFF7EC"
            position={[6, 2, 2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[6, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#EAEFF5"
            position={[-6, 3, -2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[7, 5, 1]}
          />
          <Lightformer
            form="ring"
            intensity={0.8}
            color="#F6F4EF"
            position={[0, -3, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={10}
          />
        </Environment>

        {modelUrl ? (
          <ModelErrorBoundary fallback={procedural}>
            <Suspense fallback={procedural}>
              <GltfSeatModel url={modelUrl} />
            </Suspense>
          </ModelErrorBoundary>
        ) : (
          procedural
        )}

        <ContactShadows
          position={[0, -0.78, 0]}
          opacity={finish === "matte-charcoal" ? 0.36 : 0.24}
          scale={7.2}
          blur={2.4}
          far={3.5}
          color="#171717"
        />

        <CameraController
          preset={cameraPreset}
          zoomSignal={zoomSignal}
          interactive={interactive}
        />
      </Canvas>
    </div>
  );
}
