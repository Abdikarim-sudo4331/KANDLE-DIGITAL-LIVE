import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { Materials } from "./materials";

// Each object is modelled to fit roughly inside a unit sphere (radius ~1),
// so the scene can size them in pixels. `animate` is false when the visitor
// prefers reduced motion: objects then hold a still, composed pose.

type ObjProps = { mats: Materials; animate: boolean; seed: number };

const smooth = (x: number) => x * x * (3 - 2 * x);
// 0..1 wave that rests at both ends, so motion breathes instead of ticking
const breathe = (t: number, period: number) => {
  const p = (t % period) / period;
  const w = p < 0.5 ? p * 2 : (1 - p) * 2;
  return smooth(Math.min(1, Math.max(0, (w - 0.15) / 0.7)));
};

/* 1. Web Development: sculptural </> brackets ------------------------------ */
export function CodeBrackets({ mats, animate, seed }: ObjProps) {
  const left = useRef<THREE.Group>(null!);
  const right = useRef<THREE.Group>(null!);
  const slash = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed * 3.1;
    const sep = animate ? breathe(t, 6.5) : 0.35;
    left.current.position.x = -0.5 - sep * 0.24;
    right.current.position.x = 0.5 + sep * 0.24;
    left.current.rotation.y = sep * 0.25;
    right.current.rotation.y = -sep * 0.25;
    slash.current.rotation.z = -0.38 + (animate ? Math.sin(t * 0.9) * 0.06 : 0);
    slash.current.position.z = sep * 0.18;
  });

  // One chevron arm, running from the tip (origin) toward (dx, dy)
  const ARM = 0.24;
  const arm = (dx: number, dy: number) => {
    const len = Math.hypot(dx, dy) + ARM * 0.9;
    const ang = Math.atan2(dy, dx) - Math.PI / 2;
    return (
      <RoundedBox
        args={[ARM, len, 0.26]}
        radius={0.11}
        smoothness={6}
        position={[dx / 2, dy / 2, 0]}
        rotation={[0, 0, ang]}
        material={mats.pearl}
      />
    );
  };

  return (
    <group rotation={[0.1, -0.25, 0]}>
      <group ref={left}>
        <group position={[-0.2, 0, 0]}>
          {arm(0.36, 0.5)}
          {arm(0.36, -0.5)}
        </group>
      </group>
      <RoundedBox ref={slash} args={[0.19, 1.55, 0.22]} radius={0.09} smoothness={5} material={mats.platinum} />
      <group ref={right}>
        <group position={[0.2, 0, 0]}>
          {arm(-0.36, 0.5)}
          {arm(-0.36, -0.5)}
        </group>
      </group>
    </group>
  );
}

/* 2. Photography & Videography: layered camera lens ----------------------- */
export function CameraLens({ mats, animate, seed }: ObjProps) {
  const knurl = useRef<THREE.Group>(null!);
  const focusRing = useRef<THREE.Group>(null!);
  const iris = useRef<THREE.Group>(null!);
  const glassEl = useRef<THREE.Mesh>(null!);

  const ridges = useMemo(() => Array.from({ length: 56 }, (_, i) => (i / 56) * Math.PI * 2), []);
  const blades = useMemo(() => Array.from({ length: 7 }, (_, i) => (i / 7) * Math.PI * 2), []);

  useFrame(({ clock }) => {
    if (!animate) return;
    const t = clock.elapsedTime + seed * 2.3;
    knurl.current.rotation.z = t * 0.22;
    focusRing.current.rotation.z = -t * 0.35;
    iris.current.rotation.z = Math.sin(t * 0.5) * 0.35;
    const s = 1 + Math.sin(t * 0.8) * 0.04;
    iris.current.scale.set(s, s, 1);
    glassEl.current.position.z = -0.41 + Math.sin(t * 0.6 + 1) * 0.02;
  });

  return (
    <group rotation={[0.3, -0.72, 0.05]}>
      {/* barrel (front face at z = 0.1) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.25]} material={mats.ceramic}>
        <cylinderGeometry args={[0.86, 0.92, 0.7, 64, 1]} />
      </mesh>
      {/* rear mount */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.66]} material={mats.frostedSilver}>
        <cylinderGeometry args={[0.7, 0.72, 0.16, 48, 1]} />
      </mesh>
      {/* knurled grip ring */}
      <group ref={knurl} position={[0, 0, -0.2]}>
        {ridges.map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 0.905, Math.sin(a) * 0.905, 0]} rotation={[0, 0, a]} material={mats.offWhite}>
            <boxGeometry args={[0.05, 0.045, 0.36]} />
          </mesh>
        ))}
      </group>
      {/* optical well: soft grey so depth reads through the glass */}
      <mesh position={[0, 0, 0.105]} material={mats.aperture}>
        <circleGeometry args={[0.7, 64]} />
      </mesh>
      {/* aperture blades */}
      <group ref={iris} position={[0, 0, 0.115]}>
        {blades.map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 0.34, Math.sin(a) * 0.34, 0]} rotation={[0, 0, a + 1.15]} material={mats.offWhite}>
            <boxGeometry args={[0.46, 0.15, 0.012]} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.008]} material={mats.accent}>
          <circleGeometry args={[0.13, 32]} />
        </mesh>
      </group>
      {/* front bezel + rotating focus ring */}
      <mesh position={[0, 0, 0.12]} material={mats.platinum}>
        <torusGeometry args={[0.8, 0.075, 24, 96]} />
      </mesh>
      <group ref={focusRing} position={[0, 0, 0.17]}>
        <mesh material={mats.frostedSilver}>
          <torusGeometry args={[0.68, 0.035, 16, 96]} />
        </mesh>
        {/* engraved index marks so the ring's rotation reads */}
        {[0, 0.5, 1, 1.5, 2.6, 3.6, 4.6].map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 0.73, Math.sin(a) * 0.73, 0.02]} rotation={[0, 0, a]} material={i === 0 ? mats.accent : mats.uiDetail}>
            <boxGeometry args={[0.07, 0.018, 0.01]} />
          </mesh>
        ))}
      </group>
      {/* front glass element: a shallow dome facing the viewer */}
      <mesh ref={glassEl} position={[0, 0, -0.41]} rotation={[Math.PI / 2, 0, 0]} material={mats.glass}>
        <sphereGeometry args={[0.75, 48, 16, 0, Math.PI * 2, 0, 0.75]} />
      </mesh>
    </group>
  );
}

/* 3. Artificial Intelligence: neural sphere ------------------------------- */
export function NeuralSphere({ mats, animate, seed }: ObjProps) {
  const spin = useRef<THREE.Group>(null!);
  const nodesRef = useRef<THREE.InstancedMesh>(null!);
  const core = useRef<THREE.Mesh>(null!);

  const { nodes, edges } = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1, 1);
    const pos = ico.getAttribute("position");
    const verts: THREE.Vector3[] = [];
    const key = (v: THREE.Vector3) => `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
    const index = new Map<string, number>();
    const tris: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      const k = key(v);
      if (!index.has(k)) {
        index.set(k, verts.length);
        verts.push(v);
      }
      tris.push(index.get(k)!);
    }
    const edgeSet = new Set<string>();
    const edgeList: [number, number][] = [];
    for (let i = 0; i < tris.length; i += 3) {
      for (const [a, b] of [[tris[i], tris[i + 1]], [tris[i + 1], tris[i + 2]], [tris[i + 2], tris[i]]]) {
        const k = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!edgeSet.has(k)) {
          edgeSet.add(k);
          edgeList.push([a, b]);
        }
      }
    }
    ico.dispose();
    return { nodes: verts, edges: edgeList };
  }, []);

  const edgeMatrices = useMemo(() => {
    const up = new THREE.Vector3(0, 1, 0);
    return edges.map(([a, b]) => {
      const va = nodes[a], vb = nodes[b];
      const mid = va.clone().add(vb).multiplyScalar(0.5);
      const dir = vb.clone().sub(va);
      const len = dir.length();
      const q = new THREE.Quaternion().setFromUnitVectors(up, dir.normalize());
      return new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, len, 1));
    });
  }, [nodes, edges]);

  const edgeMesh = useRef<THREE.InstancedMesh>(null!);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const base = useMemo(() => new THREE.Color("#f6f5f2"), []);
  const glow = useMemo(() => new THREE.Color("#c4ecf3"), []);
  const c = useMemo(() => new THREE.Color(), []);
  const wave = useMemo(() => new THREE.Vector3(), []);
  const ready = useRef(false);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed * 1.7;
    if (!ready.current) {
      edgeMatrices.forEach((m, i) => edgeMesh.current.setMatrixAt(i, m));
      edgeMesh.current.instanceMatrix.needsUpdate = true;
      ready.current = true;
    }
    if (animate) {
      spin.current.rotation.y = t * 0.12;
      spin.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    }
    // A slow pulse wave travels across the nodes
    wave.set(Math.cos(t * 0.7), Math.sin(t * 0.45), Math.sin(t * 0.7)).normalize();
    nodes.forEach((v, i) => {
      const d = animate ? Math.max(0, v.dot(wave)) : 0.2;
      const pulse = Math.pow(d, 6);
      const s = 0.07 * (1 + pulse * 0.7);
      tmp.position.copy(v);
      tmp.scale.setScalar(s);
      tmp.updateMatrix();
      nodesRef.current.setMatrixAt(i, tmp.matrix);
      c.copy(base).lerp(glow, pulse);
      nodesRef.current.setColorAt(i, c);
    });
    nodesRef.current.instanceMatrix.needsUpdate = true;
    if (nodesRef.current.instanceColor) nodesRef.current.instanceColor.needsUpdate = true;
    if (animate) core.current.scale.setScalar(1 + Math.sin(t * 1.3) * 0.05);
  });

  return (
    <group ref={spin}>
      <instancedMesh ref={nodesRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshPhysicalMaterial roughness={0.3} clearcoat={1} clearcoatRoughness={0.2} />
      </instancedMesh>
      <instancedMesh ref={edgeMesh} args={[undefined, undefined, edges.length]} material={mats.frostedSilver}>
        <cylinderGeometry args={[0.014, 0.014, 1, 6, 1]} />
      </instancedMesh>
      <mesh material={mats.glass}>
        <sphereGeometry args={[0.56, 48, 32]} />
      </mesh>
      <mesh ref={core} material={mats.pearl}>
        <icosahedronGeometry args={[0.24, 2]} />
      </mesh>
    </group>
  );
}

/* 4. Digital Marketing: ascending analytics chart ------------------------- */
export function AnalyticsChart({ mats, animate, seed }: ObjProps) {
  const heights = [0.5, 0.85, 1.15, 1.55];
  const bars = useRef<(THREE.Group | null)[]>([]);
  const arrow = useMemo(() => {
    const pts = [
      new THREE.Vector3(-0.78, 0.72, 0.28),
      new THREE.Vector3(-0.28, 0.98, 0.28),
      new THREE.Vector3(0.2, 1.12, 0.28),
      new THREE.Vector3(0.72, 1.62, 0.28),
    ];
    return new THREE.CatmullRomCurve3(pts);
  }, []);
  const tip = useMemo(() => {
    const end = arrow.getPoint(1);
    const dir = arrow.getTangent(1);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return { end, q };
  }, [arrow]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed * 2.9;
    bars.current.forEach((g, i) => {
      if (!g) return;
      const k = animate ? 1 + 0.12 * Math.sin(t * (0.55 + i * 0.17) + i * 1.9) + 0.05 * Math.sin(t * 1.3 + i) : 1;
      g.scale.y = k;
    });
  });

  return (
    <group rotation={[0.18, -0.5, 0]} position={[0, -0.55, 0]}>
      <RoundedBox args={[2.1, 0.12, 0.85]} radius={0.05} smoothness={4} position={[0, -0.06, 0]} material={mats.ceramic} />
      {heights.map((h, i) => (
        <group key={i} position={[-0.75 + i * 0.5, 0, 0]} ref={(el) => (bars.current[i] = el)}>
          <RoundedBox
            args={[0.34, h, 0.34]}
            radius={0.07}
            smoothness={4}
            position={[0, h / 2, 0]}
            material={i === heights.length - 1 ? mats.platinum : mats.pearl}
          />
        </group>
      ))}
      <mesh material={mats.frostedSilver}>
        <tubeGeometry args={[arrow, 64, 0.03, 10, false]} />
      </mesh>
      <mesh position={tip.end} quaternion={tip.q} material={mats.frostedSilver}>
        <coneGeometry args={[0.08, 0.2, 18]} />
      </mesh>
    </group>
  );
}

/* 5. 3D Visualization: wireframe cube with glass core --------------------- */
export function WireCube({ mats, animate, seed }: ObjProps) {
  const outer = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Group>(null!);
  const s = 0.62;

  const edges = useMemo(() => {
    const list: { p: [number, number, number]; r: [number, number, number] }[] = [];
    for (const a of [-s, s]) for (const b of [-s, s]) {
      list.push({ p: [0, a, b], r: [0, 0, Math.PI / 2] });
      list.push({ p: [a, 0, b], r: [0, 0, 0] });
      list.push({ p: [a, b, 0], r: [Math.PI / 2, 0, 0] });
    }
    return list;
  }, []);
  const corners = useMemo(() => {
    const list: [number, number, number][] = [];
    for (const x of [-s, s]) for (const y of [-s, s]) for (const z of [-s, s]) list.push([x, y, z]);
    return list;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed * 1.3;
    if (!animate) {
      outer.current.rotation.set(0.5, 0.7, 0.1);
      inner.current.rotation.set(-0.3, -0.4, 0);
      return;
    }
    outer.current.rotation.x = t * 0.21;
    outer.current.rotation.y = t * 0.29;
    outer.current.rotation.z = Math.sin(t * 0.17) * 0.3;
    inner.current.rotation.x = -t * 0.33;
    inner.current.rotation.y = -t * 0.18;
  });

  return (
    <group>
      <group ref={outer}>
        {edges.map((e, i) => (
          <mesh key={i} position={e.p} rotation={e.r} material={mats.frostedSilver}>
            <cylinderGeometry args={[0.045, 0.045, s * 2, 12, 1]} />
          </mesh>
        ))}
        {corners.map((p, i) => (
          <mesh key={i} position={p} material={mats.pearl}>
            <sphereGeometry args={[0.085, 20, 14]} />
          </mesh>
        ))}
      </group>
      <group ref={inner}>
        <RoundedBox args={[0.78, 0.78, 0.78]} radius={0.1} smoothness={4} material={mats.glass} />
        <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.06} smoothness={4} material={mats.pearl} />
      </group>
    </group>
  );
}

/* 6. Software & App Development: phone with floating UI layers ------------ */
export function AppPhone({ mats, animate, seed }: ObjProps) {
  const layers = useRef<(THREE.Group | null)[]>([]);
  const progress = useRef<THREE.Group>(null!);
  const toggle = useRef<THREE.Mesh>(null!);

  // where each UI card sits when docked on the screen, and when expanded out
  const cards = useMemo(
    () => [
      { dock: [0, 0.48, 0.08], out: [-0.92, 0.66, 0.55], rot: 0.22, w: 0.78, h: 0.4 },
      { dock: [0, 0.02, 0.08], out: [0.98, 0.14, 0.7], rot: -0.22, w: 0.78, h: 0.46 },
      { dock: [0, -0.46, 0.08], out: [-0.78, -0.6, 0.45], rot: 0.16, w: 0.78, h: 0.32 },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed * 4.1;
    cards.forEach((c, i) => {
      const g = layers.current[i];
      if (!g) return;
      const e = animate ? breathe(t - i * 0.45, 7.5) : 0.55;
      g.position.set(
        c.dock[0] + (c.out[0] - c.dock[0]) * e,
        c.dock[1] + (c.out[1] - c.dock[1]) * e,
        c.dock[2] + (c.out[2] - c.dock[2]) * e,
      );
      g.rotation.y = c.rot * e;
      g.rotation.x = -0.08 * e;
    });
    if (animate) {
      const p = (Math.sin(t * 0.9) + 1) / 2;
      progress.current.scale.x = 0.15 + p * 0.85;
      toggle.current.position.x = Math.sin(t * 0.7) > 0 ? 0.2 : 0.12;
    }
  });

  const card = (i: number, content: JSX.Element) => {
    const c = cards[i];
    return (
      <group key={i} ref={(el) => (layers.current[i] = el)}>
        <RoundedBox args={[c.w, c.h, 0.04]} radius={0.018} smoothness={3} material={i === 1 ? mats.glass : mats.pearl} />
        <group position={[0, 0, 0.025]}>{content}</group>
      </group>
    );
  };

  return (
    <group rotation={[0.06, 0.26, -0.07]} scale={0.88}>
      {/* body */}
      <RoundedBox args={[0.98, 1.98, 0.11]} radius={0.12} smoothness={6} material={mats.pearl} />
      <RoundedBox args={[0.88, 1.84, 0.02]} radius={0.08} smoothness={4} position={[0, 0, 0.056]} material={mats.screen} />
      <RoundedBox args={[0.22, 0.05, 0.02]} radius={0.02} smoothness={3} position={[0, 0.85, 0.07]} material={mats.uiDetail} />
      {/* frame edge */}
      <RoundedBox args={[1.0, 2.0, 0.07]} radius={0.13} smoothness={6} position={[0, 0, -0.03]} material={mats.frostedSilver} />

      {card(
        0,
        <>
          <mesh position={[-0.22, 0.06, 0]} material={mats.accent}>
            <circleGeometry args={[0.07, 24]} />
          </mesh>
          <RoundedBox args={[0.3, 0.05, 0.01]} radius={0.02} smoothness={2} position={[0.08, 0.08, 0]} material={mats.uiDetail} />
          <RoundedBox args={[0.2, 0.04, 0.01]} radius={0.015} smoothness={2} position={[0.03, -0.02, 0]} material={mats.uiDetail} />
          <mesh ref={toggle} position={[0.2, -0.1, 0.005]} material={mats.platinum}>
            <circleGeometry args={[0.035, 20]} />
          </mesh>
        </>,
      )}
      {card(
        1,
        <>
          {[0.12, 0.2, 0.15, 0.27, 0.22].map((h, j) => (
            <RoundedBox key={j} args={[0.07, h, 0.01]} radius={0.02} smoothness={2} position={[-0.22 + j * 0.11, -0.12 + h / 2, 0]} material={mats.uiDetail} />
          ))}
        </>,
      )}
      {card(
        2,
        <>
          <RoundedBox args={[0.48, 0.05, 0.01]} radius={0.02} smoothness={2} position={[0, 0.03, 0]} material={mats.uiDetail} />
          <group ref={progress} position={[-0.24, 0.03, 0.006]}>
            <mesh position={[0.24, 0, 0]} material={mats.accent}>
              <boxGeometry args={[0.48, 0.03, 0.005]} />
            </mesh>
          </group>
          <RoundedBox args={[0.3, 0.04, 0.01]} radius={0.015} smoothness={2} position={[-0.09, -0.07, 0]} material={mats.uiDetail} />
        </>,
      )}
    </group>
  );
}
