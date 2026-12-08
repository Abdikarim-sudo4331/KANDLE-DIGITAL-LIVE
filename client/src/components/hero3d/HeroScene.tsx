import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame, useThree, events as defaultEvents, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createMaterials } from "./materials";
import { AnalyticsChart, AppPhone, CameraLens, CodeBrackets, NeuralSphere, WireCube } from "./objects";
import type { Slot } from "./layout";

gsap.registerPlugin(ScrollTrigger);

const CAMERA_Z = 10;
const FOV = 30;

// Per-object character: depth, float rhythm, rotation habits
const OBJECTS = [
  { key: "brackets", spinAmp: 0.5, C: CodeBrackets, z: 0.6, float: [0.31, 0.42, 0.23], spin: [0.16, 0.22], entrance: 1 },
  { key: "lens", spinAmp: 0.45, C: CameraLens, z: 0.2, float: [0.27, 0.35, 0.19], spin: [0.1, 0.17], entrance: 3 },
  { key: "neural", spinAmp: 0.6, C: NeuralSphere, z: -0.6, float: [0.22, 0.29, 0.31], spin: [0.08, 0.1], entrance: 0 },
  { key: "chart", spinAmp: 0.3, C: AnalyticsChart, z: 0.3, float: [0.36, 0.25, 0.28], spin: [0.12, 0.2], entrance: 5 },
  { key: "cube", spinAmp: 0.6, C: WireCube, z: -1.0, float: [0.4, 0.33, 0.21], spin: [0.06, 0.09], entrance: 2 },
  { key: "phone", spinAmp: 0.28, C: AppPhone, z: 0.8, float: [0.24, 0.38, 0.27], spin: [0.14, 0.2], entrance: 4 },
] as const;

type Shared = {
  pointer: THREE.Vector2; // NDC relative to the hero section
  pointerActive: boolean;
  scroll: number; // 0 at top, 1 when the hero has scrolled away
};

type SceneProps = {
  section: HTMLElement;
  slots: Slot[];
  size: { width: number; height: number };
  animate: boolean;
  allowDrag: boolean;
};

export default function HeroScene({ section, slots, size, animate, allowDrag }: SceneProps) {
  const shared = useRef<Shared>({ pointer: new THREE.Vector2(0, 0), pointerActive: false, scroll: 0 });
  const wrapper = useRef<HTMLDivElement>(null!);
  const visible = useRef(true);

  // Pointer position over the hero (works over the text too, not just the canvas)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      shared.current.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      shared.current.pointerActive = e.clientY >= r.top && e.clientY <= r.bottom;
    };
    const onLeave = () => (shared.current.pointerActive = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [section]);

  // Scroll-driven transition: objects drift apart and the layer fades as the hero leaves
  useEffect(() => {
    if (!animate) return;
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        shared.current.scroll = self.progress;
        if (wrapper.current) wrapper.current.style.opacity = String(1 - Math.min(1, self.progress * 1.25));
      },
    });
    return () => st.kill();
  }, [section, animate]);

  return (
    <div ref={wrapper} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={animate ? "always" : "demand"}
        camera={{ position: [0, 0, CAMERA_Z], fov: FOV, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.0 }}
        eventSource={section}
        events={(store) => ({
          ...defaultEvents(store),
          compute(event, state) {
            const r = section.getBoundingClientRect();
            const e = event as PointerEvent;
            state.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
            state.raycaster.setFromCamera(state.pointer, state.camera);
          },
        })}
        style={{ position: "absolute", inset: 0 }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.style.opacity = "0";
          requestAnimationFrame(() => {
            gl.domElement.style.transition = "opacity 1.2s ease";
            gl.domElement.style.opacity = "1";
          });
        }}
      >
        <PauseWhenHidden section={section} visible={visible} animate={animate} />
        <Lights />
        <Objects slots={slots} size={size} shared={shared} animate={animate} allowDrag={allowDrag} />
      </Canvas>
    </div>
  );
}

function PauseWhenHidden({ section, visible, animate }: { section: HTMLElement; visible: MutableRefObject<boolean>; animate: boolean }) {
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => {
    if (!animate) return;
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      setFrameloop(entry.isIntersecting && !document.hidden ? "always" : "never");
    });
    io.observe(section);
    const onVis = () => setFrameloop(visible.current && !document.hidden ? "always" : "never");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [section, animate, setFrameloop, visible]);
  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[-4, 6, 7]} intensity={1.5} />
      <directionalLight position={[6, -3, 4]} intensity={0.35} color="#e3f5f9" />
      <Environment resolution={128} frames={1}>
        {/* light studio backdrop, so metals reflect soft white, never black */}
        <color attach="background" args={["#e9edf1"]} />
        {/* soft studio: big overhead softbox, side strips, a faint warm kicker */}
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 3]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1.1} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={0.9} position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={0.5} color="#ffe9d6" position={[3, -4, 4]} scale={3} />
        <Lightformer form="rect" intensity={0.6} position={[0, 0, 8]} scale={[8, 8, 1]} />
      </Environment>
    </>
  );
}

function Objects({
  slots,
  size,
  shared,
  animate,
  allowDrag,
}: {
  slots: Slot[];
  size: { width: number; height: number };
  shared: MutableRefObject<Shared>;
  animate: boolean;
  allowDrag: boolean;
}) {
  const mats = useMemo(() => createMaterials(), []);
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);

  // Cinematic entrance, staggered in an organic (non-sequential) order
  const intro = useMemo(() => OBJECTS.map(() => ({ v: animate ? 0 : 1 })), [animate]);
  useEffect(() => {
    if (!animate) return;
    const tweens = OBJECTS.map((o, i) =>
      gsap.to(intro[i], { v: 1, duration: 2.1, ease: "expo.out", delay: 0.65 + o.entrance * 0.13 }),
    );
    return () => tweens.forEach((t) => t.kill());
  }, [intro, animate]);

  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => invalidate(), [slots, invalidate]);

  return (
    <>
      {OBJECTS.map((o, i) => {
        const slot = slots[i];
        if (!slot) return null;
        // convert pixel slot to world units at this object's depth
        const viewH = 2 * (CAMERA_Z - o.z) * Math.tan((FOV * Math.PI) / 360);
        const wpp = viewH / size.height;
        const home = new THREE.Vector3((slot.x - size.width / 2) * wpp, -(slot.y - size.height / 2) * wpp, o.z);
        const scale = slot.r * wpp;
        const C = o.C;
        return (
          <Floating
            key={o.key}
            index={i}
            home={home}
            scale={scale}
            def={o}
            shared={shared}
            intro={intro[i]}
            animate={animate}
            allowDrag={allowDrag}
          >
            <C mats={mats} animate={animate} seed={i + 1} />
          </Floating>
        );
      })}
    </>
  );
}

const plane = new THREE.Plane();
const hit = new THREE.Vector3();
const tmpV = new THREE.Vector3();
const ray = new THREE.Raycaster();

function Floating({
  index,
  home,
  scale,
  def,
  shared,
  intro,
  animate,
  allowDrag,
  children,
}: {
  index: number;
  home: THREE.Vector3;
  scale: number;
  def: (typeof OBJECTS)[number];
  shared: MutableRefObject<Shared>;
  intro: { v: number };
  animate: boolean;
  allowDrag: boolean;
  children: ReactNode;
}) {
  const outer = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Group>(null!);
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);

  const st = useRef({
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    tilt: new THREE.Vector2(),
    tiltVel: new THREE.Vector2(),
    hover: 0,
    hoverVel: 0,
    hovered: false,
    dragging: false,
    dragTarget: new THREE.Vector3(),
    grab: new THREE.Vector3(),
    releasedAt: -10,
    scroll: 0,
    spinY: 0,
  });

  // set the initial pose immediately (also used for reduced motion)
  useEffect(() => {
    st.current.pos.copy(home);
  }, [home]);

  const toWorld = (clientX: number, clientY: number, out: THREE.Vector3) => {
    const r = (gl.domElement.parentElement ?? gl.domElement).getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    plane.set(new THREE.Vector3(0, 0, 1), -home.z);
    return ray.ray.intersectPlane(plane, out);
  };

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    if (!allowDrag || e.pointerType === "touch") return;
    e.stopPropagation();
    e.nativeEvent.preventDefault();
    const s = st.current;
    if (!toWorld(e.clientX, e.clientY, hit)) return;
    s.dragging = true;
    s.grab.copy(hit).sub(s.pos);
    s.dragTarget.copy(s.pos);
    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
    const move = (ev: PointerEvent) => {
      if (toWorld(ev.clientX, ev.clientY, hit)) s.dragTarget.copy(hit).sub(s.grab);
    };
    const up = () => {
      s.dragging = false;
      s.releasedAt = performance.now() / 1000;
      document.body.style.cursor = s.hovered ? "grab" : "";
      document.body.style.userSelect = "";
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const t = clock.elapsedTime;
    const s = st.current;
    const g = outer.current;
    if (!g) return;

    if (!animate) {
      g.position.copy(home);
      g.scale.setScalar(scale);
      inner.current.rotation.set(0.15, -0.2 + index * 0.35, 0);
      return;
    }

    const now = performance.now() / 1000;
    s.scroll += (shared.current.scroll - s.scroll) * Math.min(1, dt * 6);

    // --- target position -------------------------------------------------
    const target = tmpV.copy(home);
    const [fx, fy, fz] = def.float;
    const amp = scale * 0.16;
    target.x += (Math.sin(t * fx + index * 1.7) + Math.sin(t * fx * 0.53 + index) * 0.4) * amp;
    target.y += (Math.sin(t * fy + index * 2.3) + Math.sin(t * fy * 0.61 + 2) * 0.35) * amp * 1.25;
    target.z += Math.sin(t * fz + index) * amp * 0.8;

    // mouse parallax, stronger for nearer objects
    const depthK = 0.12 + (def.z + 1) * 0.09;
    target.x += shared.current.pointer.x * depthK;
    target.y += shared.current.pointer.y * depthK * 0.7;

    // cursor proximity: gently lean away from the cursor
    if (shared.current.pointerActive && !s.dragging) {
      ray.setFromCamera(shared.current.pointer, camera);
      plane.set(new THREE.Vector3(0, 0, 1), -home.z);
      if (ray.ray.intersectPlane(plane, hit)) {
        const dx = s.pos.x - hit.x;
        const dy = s.pos.y - hit.y;
        const d = Math.hypot(dx, dy);
        const radius = scale * 2.1;
        if (d < radius && d > 1e-4) {
          const push = Math.pow(1 - d / radius, 2) * scale * 0.42;
          target.x += (dx / d) * push;
          target.y += (dy / d) * push;
        }
      }
    }

    // scroll: drift apart and upward at depth-dependent speeds
    target.x += home.x * s.scroll * 0.35;
    target.y += s.scroll * (1.4 + (def.z + 1) * 0.9);

    // entrance: rise in from below
    const iv = intro.v;
    target.y -= (1 - iv) * (1.6 + index * 0.1);

    if (s.dragging) target.copy(s.dragTarget);

    // --- spring integration ---------------------------------------------
    const returning = now - s.releasedAt < 2.2;
    const k = s.dragging ? 220 : returning ? 11 : 34;
    const c = s.dragging ? 24 : returning ? 2.8 : 7.5;
    s.vel.x += ((target.x - s.pos.x) * k - s.vel.x * c) * dt;
    s.vel.y += ((target.y - s.pos.y) * k - s.vel.y * c) * dt;
    s.vel.z += ((target.z - s.pos.z) * k - s.vel.z * c) * dt;
    s.pos.addScaledVector(s.vel, dt);
    g.position.copy(s.pos);

    // --- rotation: own slow spin + momentum tilt + hover lean -------------
    const [sx, sy] = def.spin;
    s.spinY += dt * sy * (s.dragging ? 0.3 : 1);
    const tiltTarget = new THREE.Vector2(-s.vel.y * 0.22, s.vel.x * 0.22);
    if (s.hovered && !s.dragging) {
      tiltTarget.x += -shared.current.pointer.y * 0.25;
      tiltTarget.y += shared.current.pointer.x * 0.25;
    }
    s.tiltVel.x += ((tiltTarget.x - s.tilt.x) * 40 - s.tiltVel.x * 9) * dt;
    s.tiltVel.y += ((tiltTarget.y - s.tilt.y) * 40 - s.tiltVel.y * 9) * dt;
    s.tilt.addScaledVector(s.tiltVel, dt);
    inner.current.rotation.set(
      Math.sin(t * sx + index) * 0.28 + s.tilt.x,
      Math.sin(s.spinY) * def.spinAmp + s.tilt.y + (1 - iv) * 1.6 + s.scroll * 0.8,
      Math.sin(t * sx * 0.7 + index * 2) * 0.12 - s.vel.x * 0.04,
    );

    // --- scale: entrance, hover, scroll ---------------------------------
    const hoverTarget = s.dragging ? 1.12 : s.hovered ? 1.07 : 1;
    s.hoverVel += ((hoverTarget - 1 - s.hover) * 160 - s.hoverVel * 16) * dt;
    s.hover += s.hoverVel * dt;
    const sc = scale * (0.35 + 0.65 * iv) * (1 + s.hover) * (1 - s.scroll * 0.2);
    g.scale.setScalar(Math.max(0.0001, sc));
  });

  return (
    <group ref={outer} position={home} scale={scale}>
      <group
        ref={inner}
        onPointerOver={(e) => {
          if (!animate) return;
          e.stopPropagation();
          st.current.hovered = true;
          if (allowDrag && !st.current.dragging) document.body.style.cursor = "grab";
        }}
        onPointerOut={() => {
          st.current.hovered = false;
          if (!st.current.dragging) document.body.style.cursor = "";
        }}
        onPointerDown={onPointerDown}
      >
        {children}
        {/* invisible hit area so the whole object is easy to grab */}
        <mesh>
          <sphereGeometry args={[1.05, 12, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
