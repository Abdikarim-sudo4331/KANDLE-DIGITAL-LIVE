import * as THREE from "three";

// Near-white material library for the hero objects.
// Pearl, ceramic and off-white surfaces with frosted silver / platinum details
// and a little translucent glass. Colours are deliberately quiet so the
// objects sit on the existing light background without fighting the brand.

export const BRAND_CYAN = new THREE.Color("#06b6d4");

export function createMaterials() {
  const pearl = new THREE.MeshPhysicalMaterial({
    color: "#f7f6f3",
    roughness: 0.3,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.18,
    sheen: 0.5,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color("#fffaf2"),
  });

  const ceramic = new THREE.MeshPhysicalMaterial({
    color: "#efede9",
    roughness: 0.52,
    metalness: 0,
    clearcoat: 0.45,
    clearcoatRoughness: 0.35,
  });

  const offWhite = new THREE.MeshStandardMaterial({
    color: "#e6e5e1",
    roughness: 0.6,
    metalness: 0,
  });

  const frostedSilver = new THREE.MeshPhysicalMaterial({
    color: "#e1e4e8",
    roughness: 0.4,
    metalness: 0.5,
    clearcoat: 0.3,
  });

  const platinum = new THREE.MeshPhysicalMaterial({
    color: "#eceef1",
    roughness: 0.26,
    metalness: 0.7,
    clearcoat: 0.6,
    clearcoatRoughness: 0.1,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: "#f3f8fa",
    roughness: 0.16,
    metalness: 0,
    transmission: 1,
    thickness: 0.6,
    ior: 1.42,
    transparent: true,
    opacity: 0.95,
  });

  const screen = new THREE.MeshStandardMaterial({
    color: "#fbfcfc",
    roughness: 0.35,
    emissive: new THREE.Color("#ffffff"),
    emissiveIntensity: 0.12,
  });

  const uiDetail = new THREE.MeshStandardMaterial({ color: "#d9dde2", roughness: 0.5 });

  // Soft cool grey inside the lens, so the optics read through the glass
  const aperture = new THREE.MeshStandardMaterial({ color: "#c3cad2", roughness: 0.45, metalness: 0.2 });

  // The only touch of colour: a quiet brand-cyan accent on a few tiny details.
  const accent = new THREE.MeshStandardMaterial({
    color: "#cdebf0",
    roughness: 0.4,
    emissive: BRAND_CYAN,
    emissiveIntensity: 0.04,
  });

  return { pearl, ceramic, offWhite, frostedSilver, platinum, glass, screen, uiDetail, accent, aperture };
}

export type Materials = ReturnType<typeof createMaterials>;
