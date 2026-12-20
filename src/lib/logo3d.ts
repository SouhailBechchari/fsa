import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

const LOGO_URL = '/assets/logo/fsa-logo-icone-couleur.svg'

let svgTextPromise: Promise<string> | null = null

/**
 * Loads the official FSA icon SVG and turns its vector paths into an extruded
 * 3D group. The SVG text is cached; each call builds a fresh group with fresh
 * materials so opacity/rotation can be animated independently.
 */
export async function createLogo3D(): Promise<THREE.Group> {
  if (!svgTextPromise) {
    svgTextPromise = fetch(LOGO_URL).then((r) => {
      if (!r.ok) throw new Error('Logo SVG introuvable')
      return r.text()
    })
  }
  const text = await svgTextPromise
  const parsed = new SVGLoader().parse(text)

  const group = new THREE.Group()
  const meshes: THREE.Mesh[] = []

  parsed.paths.forEach((path) => {
    const shapes = SVGLoader.createShapes(path)
    const baseColor = path.color ?? new THREE.Color('#3F6E4D')
    shapes.forEach((shape) => {
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.022,
        bevelSegments: 4,
        curveSegments: 24,
      })
      // Smooth normals for a premium, less "faceted" look.
      geometry.computeVertexNormals()
      const isLight = baseColor.getHex() === 0x7fa585
      const material = new THREE.MeshPhysicalMaterial({
        color: baseColor.clone(),
        emissive: new THREE.Color(isLight ? 0x6ea07f : 0x244c33),
        emissiveIntensity: isLight ? 0.22 : 0.38,
        roughness: isLight ? 0.28 : 0.22,
        metalness: 0.55,
        clearcoat: 0.85,
        clearcoatRoughness: 0.18,
        reflectivity: 0.7,
        transparent: true,
        opacity: 0,
        side: THREE.FrontSide,
      })
      const mesh = new THREE.Mesh(geometry, material)
      meshes.push(mesh)
      group.add(mesh)
    })
  })

  // Fallback if the SVG cannot be interpreted: still show a branded solid.
  if (meshes.length === 0) {
    const geometry = new THREE.IcosahedronGeometry(1.2, 1)
    const material = new THREE.MeshPhysicalMaterial({
      color: '#3F6E4D', roughness: 0.28, metalness: 0.55, clearcoat: 0.8,
      transparent: true, opacity: 0,
    })
    const mesh = new THREE.Mesh(geometry, material)
    meshes.push(mesh)
    group.add(mesh)
  }

  // Normalise: flip SVG Y axis, scale to ~2.5 units, then recenter using the
  // SCALED center (otherwise the logo is pushed far off-screen).
  const box = new THREE.Box3().setFromObject(group)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const scale = 2.5 / Math.max(size.x || 1, size.y || 1)
  group.scale.set(scale, -scale, scale)
  group.position.set(-center.x * scale, center.y * scale, -center.z * scale)

  group.userData.meshes = meshes
  return group
}

/** Adds a thin gold edge overlay to each extruded shape. */
export function addGoldEdges(group: THREE.Group, color = 0xf0d9a8) {
  const meshes = (group.userData.meshes ?? []) as THREE.Mesh[]
  const lines: THREE.LineSegments[] = []
  meshes.forEach((mesh) => {
    const edges = new THREE.EdgesGeometry(mesh.geometry, 28)
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
    const line = new THREE.LineSegments(edges, material)
    line.position.copy(mesh.position)
    line.rotation.copy(mesh.rotation)
    line.scale.copy(mesh.scale)
    group.add(line)
    lines.push(line)
  })
  group.userData.lines = lines
  return lines
}

export function disposeLogo(group: THREE.Group) {
  const meshes = (group.userData.meshes ?? []) as THREE.Mesh[]
  const lines = (group.userData.lines ?? []) as THREE.LineSegments[]
  meshes.forEach((m) => {
    m.geometry.dispose()
    ;(m.material as THREE.Material).dispose()
  })
  lines.forEach((l) => {
    l.geometry.dispose()
    ;(l.material as THREE.Material).dispose()
  })
}
