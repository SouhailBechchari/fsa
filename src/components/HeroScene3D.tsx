import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { addGoldEdges, createLogo3D, disposeLogo } from '../lib/logo3d'

interface Props {
  className?: string
  /** 'intro' = scène affichée dans le loader, 'hero' = scène finale */
  mode?: 'intro' | 'hero'
  /** horloge commune (ms) pour que l'objet garde la même phase entre les deux */
  startAt?: number
}

/**
 * The FSA logo extruded from its SVG, with gold edges, rings and particles.
 * Rendered twice (loader + hero) but driven by the same start time so the
 * motion continues seamlessly when the opening panels split.
 */
export function HeroScene3D({ className = '', mode = 'hero', startAt }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const intro = mode === 'intro'
    const origin = startAt ?? performance.now()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 7.5)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'

    // Procedural environment for realistic reflections (no external HDR needed).
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envScene = new THREE.Scene()
    envScene.background = new THREE.Color(0x16281c)
    const envGeo = new THREE.BoxGeometry(10, 10, 10)
    const envMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: 0x16281c })
    envScene.add(new THREE.Mesh(envGeo, envMat))
    const warmPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 2),
      new THREE.MeshBasicMaterial({ color: 0xf2dfb6 })
    )
    warmPanel.position.set(2.5, 2.5, 4)
    warmPanel.lookAt(0, 0, 0)
    envScene.add(warmPanel)
    const coolPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(3, 3),
      new THREE.MeshBasicMaterial({ color: 0x6fa885 })
    )
    coolPanel.position.set(-3, -1, 3)
    coolPanel.lookAt(0, 0, 0)
    envScene.add(coolPanel)
    const softPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 2.5),
      new THREE.MeshBasicMaterial({ color: 0xf8f2e8 })
    )
    softPanel.position.set(-1, 3, -3)
    softPanel.lookAt(0, 0, 0)
    envScene.add(softPanel)
    scene.environment = pmrem.fromScene(envScene, 0.04).texture
    envGeo.dispose()
    envMat.dispose()
    warmPanel.geometry.dispose(); (warmPanel.material as THREE.Material).dispose()
    coolPanel.geometry.dispose(); (coolPanel.material as THREE.Material).dispose()
    softPanel.geometry.dispose(); (softPanel.material as THREE.Material).dispose()

    scene.add(new THREE.AmbientLight(0xf7f1e6, 0.9))
    const key = new THREE.DirectionalLight(0xffefcf, 2.2)
    key.position.set(4, 5, 6)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x7fb08d, 2.4)
    rim.position.set(-5, -2, -4)
    scene.add(rim)
    const fill = new THREE.PointLight(0xdacaa6, 18, 20)
    fill.position.set(2, 1.5, 4)
    scene.add(fill)

    const world = new THREE.Group()
    world.position.y = intro ? 0 : -0.25
    scene.add(world)

    // ---- Logo -------------------------------------------------------------
    let logo: THREE.Group | null = null
    let baseScale = 1
    let baseY = 0
    let disposed = false

    createLogo3D()
      .then((group) => {
        if (disposed) {
          disposeLogo(group)
          return
        }
        addGoldEdges(group)
        baseScale = Math.abs(group.scale.x)
        baseY = group.position.y
        logo = group
        world.add(group)
      })
      .catch(() => {})

    // ---- Halo glow (soft backdrop) ----------------------------------------
    const haloCanvas = document.createElement('canvas')
    haloCanvas.width = 256
    haloCanvas.height = 256
    const hctx = haloCanvas.getContext('2d')!
    const grad = hctx.createRadialGradient(128, 128, 10, 128, 128, 128)
    grad.addColorStop(0, 'rgba(218,202,166,0.55)')
    grad.addColorStop(0.35, 'rgba(111,168,133,0.22)')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    hctx.fillStyle = grad
    hctx.fillRect(0, 0, 256, 256)
    const haloTex = new THREE.CanvasTexture(haloCanvas)
    const haloMat = new THREE.SpriteMaterial({
      map: haloTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const halo = new THREE.Sprite(haloMat)
    halo.scale.set(5.8, 5.8, 1)
    halo.position.set(0, 0.1, -0.8)
    // Loading screen: clean logo only, no halo cloud around it.
    halo.visible = !intro
    world.add(halo)

    // ---- Orbiting rings ---------------------------------------------------
    const ringGeo = new THREE.TorusGeometry(2.2, 0.01, 16, 180)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe6d7b3, transparent: true, opacity: 0 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.set(1.18, 0.22, 0.35)
    world.add(ring)

    const ring2Geo = new THREE.TorusGeometry(2.65, 0.006, 16, 180)
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x7ea98a, transparent: true, opacity: 0 })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.set(-0.55, 0.85, -0.18)
    world.add(ring2)

    const ring3Geo = new THREE.TorusGeometry(1.75, 0.004, 16, 180)
    const ring3Mat = new THREE.MeshBasicMaterial({ color: 0xdacaa6, transparent: true, opacity: 0 })
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat)
    ring3.rotation.set(0.35, -0.55, 1.1)
    world.add(ring3)

    // ---- Satellites -------------------------------------------------------
    const satGeo = new THREE.SphereGeometry(0.05, 20, 20)
    const satMat = new THREE.MeshBasicMaterial({ color: 0xf4efe6, transparent: true, opacity: 0 })
    const satellites: THREE.Mesh[] = []
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(satGeo, satMat.clone())
      world.add(s)
      satellites.push(s)
    }

    // ---- Particle field ---------------------------------------------------
    const COUNT = 260
    const pGeo = new THREE.BufferGeometry()
    const pArr = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const r = 2.2 + Math.random() * 2.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pArr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pArr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7
      pArr[i * 3 + 2] = r * Math.cos(phi)
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3))
    const pMat = new THREE.PointsMaterial({
      color: 0xe8d9b8, size: 0.02, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending,
    })
    const particles = new THREE.Points(pGeo, pMat)
    world.add(particles)

    // Secondary dust layer for depth.
    const COUNT2 = 90
    const p2Geo = new THREE.BufferGeometry()
    const p2Arr = new Float32Array(COUNT2 * 3)
    for (let i = 0; i < COUNT2; i++) {
      const r = 1.6 + Math.random() * 1.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      p2Arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      p2Arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7
      p2Arr[i * 3 + 2] = r * Math.cos(phi)
    }
    p2Geo.setAttribute('position', new THREE.BufferAttribute(p2Arr, 3))
    const p2Mat = new THREE.PointsMaterial({
      color: 0x8fbc9a, size: 0.028, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending,
    })
    const particles2 = new THREE.Points(p2Geo, p2Mat)
    world.add(particles2)

    // ---- Interaction ------------------------------------------------------
    const pointer = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!intro) window.addEventListener('pointermove', onPointer, { passive: true })

    // ---- Resize -----------------------------------------------------------
    const resize = () => {
      const w = mount.clientWidth || 1
      const h = mount.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    // ---- Animate ----------------------------------------------------------
    let raf = 0
    const animate = () => {
      raf = requestAnimationFrame(animate)
      // Shared clock: loader and hero render the exact same frame of motion.
      const t = (performance.now() - origin) / 1000
      const raw = Math.min(t / 1.8, 1)
      const e = 1 - Math.pow(1 - raw, 3)

      haloMat.opacity = intro ? 0 : e * 0.55
      ringMat.opacity = e * 0.5
      ring2Mat.opacity = e * 0.28
      ring3Mat.opacity = e * 0.22
      pMat.opacity = intro ? 0 : e * 0.75
      p2Mat.opacity = intro ? 0 : e * 0.55
      satellites.forEach((s, i) => {
        ;(s.material as THREE.MeshBasicMaterial).opacity = e * (0.65 + (i % 2) * 0.25)
      })

      if (logo) {
        const meshes = (logo.userData.meshes ?? []) as THREE.Mesh[]
        const lines = (logo.userData.lines ?? []) as THREE.LineSegments[]
        meshes.forEach((m) => {
          const mat = m.material as THREE.MeshPhysicalMaterial
          if (mat.userData.baseEmissive === undefined) mat.userData.baseEmissive = mat.emissiveIntensity
          mat.opacity = e * 0.98
          // Subtle emissive pulse for a premium "alive" feel.
          mat.emissiveIntensity = mat.userData.baseEmissive + Math.sin(t * 0.9) * 0.04
        })
        lines.forEach((l) => {
          ;(l.material as THREE.LineBasicMaterial).opacity = e * (0.35 + 0.12 * Math.sin(t * 1.4))
        })
        const s = baseScale * (0.84 + e * 0.16) * (intro ? 0.92 : 0.82)
        logo.scale.set(s, -s, s)
        const bob = reduce ? 0 : Math.sin(t * 0.9) * 0.06
        logo.position.y = baseY + (1 - e) * -0.35 + bob
        if (!reduce) {
          // Slow showcase rotation that reveals depth, biased to a flattering angle.
          logo.rotation.y = -0.45 + Math.sin(t * 0.32) * 0.55
          logo.rotation.x = 0.08 + Math.sin(t * 0.22) * 0.12
          logo.rotation.z = Math.sin(t * 0.18) * 0.04
        } else {
          logo.rotation.set(0.05, -0.25, 0)
        }
      }

      world.scale.setScalar(0.92 + e * 0.08)

      if (!reduce) {
        halo.scale.setScalar(5.6 + Math.sin(t * 0.7) * 0.18)
        ring.rotation.z = 0.35 + Math.sin(t * 0.25) * 0.1
        ring.rotation.x = 1.18 + Math.cos(t * 0.18) * 0.06
        ring2.rotation.y = 0.8 - t * 0.05
        ring2.rotation.x = -0.55 + Math.sin(t * 0.2) * 0.08
        ring3.rotation.z = 1.1 + t * 0.035
        ring3.rotation.y = -0.55 + Math.sin(t * 0.28) * 0.1
        particles.rotation.y = t * 0.03
        particles.rotation.x = Math.sin(t * 0.1) * 0.06
        particles2.rotation.y = -t * 0.045
        particles2.rotation.z = Math.cos(t * 0.12) * 0.08
        satellites.forEach((s, i) => {
          const a = t * (0.42 + i * 0.11) + i * ((Math.PI * 2) / 4)
          const r = 1.9 + (i % 2) * 0.45
          s.position.set(Math.cos(a) * r, Math.sin(a * 1.2) * 0.75, Math.sin(a) * r * 0.55)
        })
        // Soft pointer parallax.
        world.rotation.y += (pointer.x * 0.25 - world.rotation.y) * 0.03
        world.rotation.x += (-pointer.y * 0.16 - world.rotation.x) * 0.03
        world.position.y = (intro ? 0 : -0.25) + Math.sin(t * 0.6) * 0.03
        fill.position.x = 2 + pointer.x * 0.8
        fill.position.y = 1.5 - pointer.y * 0.6
      }

      renderer.render(scene, camera)
    }
    animate()

    // ---- Cleanup ----------------------------------------------------------
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      if (logo) {
        world.remove(logo)
        disposeLogo(logo)
      }
      haloTex.dispose(); haloMat.dispose()
      ringGeo.dispose(); ringMat.dispose()
      ring2Geo.dispose(); ring2Mat.dispose()
      ring3Geo.dispose(); ring3Mat.dispose()
      satGeo.dispose(); satellites.forEach((s) => (s.material as THREE.Material).dispose())
      pGeo.dispose(); pMat.dispose()
      p2Geo.dispose(); p2Mat.dispose()
      scene.environment?.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [mode, origin])

  return <div ref={mountRef} className={className} aria-hidden="true" />
}
