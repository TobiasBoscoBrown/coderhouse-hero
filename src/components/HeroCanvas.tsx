import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * WebGL centerpiece: an auto-rotating low-poly wireframe HOUSE (cube + pyramid
 * roof) nodding to the Coderhouse logo, edges glowing orange, surrounded by a
 * drifting field of warm particles. Gentle mouse parallax. Honors
 * prefers-reduced-motion (renders a single static frame).
 */
export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const BRAND = new THREE.Color('#FF5C2D')
    const AMBER = new THREE.Color('#FFB37A')

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'

    // --- Scene + Camera ---
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 7)

    // Group that holds the house so we can tilt the whole thing with the mouse.
    const group = new THREE.Group()
    scene.add(group)

    // --- Build a stylized house geometry (cube body + pyramid roof) ---
    const houseGeo = buildHouseGeometry()

    // Glowing wireframe edges
    const edges = new THREE.EdgesGeometry(houseGeo, 1)
    const lineMat = new THREE.LineBasicMaterial({
      color: BRAND,
      transparent: true,
      opacity: 0.95,
    })
    const wire = new THREE.LineSegments(edges, lineMat)
    group.add(wire)

    // Faint translucent solid behind the wireframe for depth
    const solidMat = new THREE.MeshBasicMaterial({
      color: '#FF5C2D',
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
    const solid = new THREE.Mesh(houseGeo, solidMat)
    group.add(solid)

    // Glowing vertex nodes at the corners
    const nodeGeo = new THREE.BufferGeometry()
    nodeGeo.setAttribute(
      'position',
      houseGeo.getAttribute('position').clone()
    )
    const nodeMat = new THREE.PointsMaterial({
      color: AMBER,
      size: 0.16,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const nodes = new THREE.Points(nodeGeo, nodeMat)
    group.add(nodes)

    // --- Particle field ---
    const PARTICLE_COUNT = 480
    const pPositions = new Float32Array(PARTICLE_COUNT * 3)
    const pSpeeds = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 4 + Math.random() * 7
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7
      pPositions[i * 3 + 2] = r * Math.cos(phi)
      pSpeeds[i] = 0.0015 + Math.random() * 0.004
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(pPositions, 3)
    )
    const particleMat = new THREE.PointsMaterial({
      color: BRAND,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // --- Mouse parallax (lerped) ---
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      target.x = nx * 0.35
      target.y = ny * 0.25
    }
    window.addEventListener('pointermove', onPointerMove)

    // --- Resize handling ---
    const resize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      if (w === 0 || h === 0) return
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    let raf = 0
    const clock = new THREE.Clock()

    const renderStatic = () => {
      group.rotation.set(-0.12, 0.5, 0)
      renderer.render(scene, camera)
    }

    const animate = () => {
      raf = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Auto-rotate the house slowly
      group.rotation.y += 0.0045
      group.rotation.x = -0.12 + Math.sin(t * 0.4) * 0.06

      // Lerp mouse tilt into the group
      current.x += (target.x - current.x) * 0.05
      current.y += (target.y - current.y) * 0.05
      group.rotation.z = current.x * 0.15
      group.position.x = current.x * 0.4
      group.position.y = -current.y * 0.4

      // Pulse the wireframe glow gently
      lineMat.opacity = 0.8 + Math.sin(t * 1.6) * 0.18

      // Drift particles outward + recycle
      const pos = particleGeo.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const iy = i * 3 + 1
        pos.array[iy] = (pos.array[iy] as number) + pSpeeds[i]
        if ((pos.array[iy] as number) > 6) {
          pos.array[iy] = -6
        }
      }
      pos.needsUpdate = true
      particles.rotation.y = t * 0.02

      renderer.render(scene, camera)
    }

    if (reducedMotion) {
      // Single static frame, no loop.
      resize()
      renderStatic()
    } else {
      animate()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      ro.disconnect()
      houseGeo.dispose()
      edges.dispose()
      lineMat.dispose()
      solidMat.dispose()
      nodeGeo.dispose()
      nodeMat.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [reducedMotion])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  )
}

/** Build a unit house: a box body with a pyramid roof on top. */
function buildHouseGeometry(): THREE.BufferGeometry {
  const body = new THREE.BoxGeometry(2.4, 2, 2.4)
  body.translate(0, -0.5, 0)

  // Pyramid roof: a 4-sided cone
  const roof = new THREE.ConeGeometry(1.9, 1.5, 4)
  roof.rotateY(Math.PI / 4)
  roof.translate(0, 1.25, 0)

  const merged = mergeGeometries([body, roof])
  merged.computeVertexNormals()
  return merged
}

/** Minimal geometry merge (positions only) to avoid extra deps. */
function mergeGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const result = new THREE.BufferGeometry()
  let total = 0
  const nonIndexed = geos.map((g) => {
    const ng = g.index ? g.toNonIndexed() : g
    total += ng.getAttribute('position').count
    return ng
  })
  const positions = new Float32Array(total * 3)
  let offset = 0
  for (const g of nonIndexed) {
    const arr = g.getAttribute('position').array as ArrayLike<number>
    positions.set(arr, offset)
    offset += arr.length
  }
  result.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return result
}
