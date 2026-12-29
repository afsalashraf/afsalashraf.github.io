import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export type ClusterFilter = 'all' | 'nvidia' | 'cloud' | 'k8s' | 'devops'

type Props = {
  filter: ClusterFilter
  reducedMotion: boolean
}

type Stream = {
  curve: THREE.CatmullRomCurve3
  particles: THREE.Points
  speeds: Float32Array
  group: ClusterFilter | 'all'
}

function makeGpuTray(accent: number, nvidia = false) {
  const g = new THREE.Group()
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.22, 0.86),
    new THREE.MeshStandardMaterial({
      color: nvidia ? 0x142016 : 0x121c2a,
      metalness: 0.72,
      roughness: 0.24,
      emissive: accent,
      emissiveIntensity: nvidia ? 0.22 : 0.12,
    }),
  )
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(body.geometry),
    new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.7 }),
  )
  g.add(body, edges)

  for (let i = 0; i < 4; i++) {
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.025, 0.02),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? accent : 0x00ff66 }),
    )
    led.position.set(-0.28 + i * 0.16, 0.02, 0.44)
    g.add(led)
  }

  for (let i = 0; i < 5; i++) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.012, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x2a3b4d, metalness: 0.8, roughness: 0.3 }),
    )
    fin.position.set(0, 0.08, -0.28 + i * 0.08)
    g.add(fin)
  }

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.03, 0.18),
    new THREE.MeshBasicMaterial({ color: nvidia ? 0x76b900 : accent }),
  )
  plate.position.set(0.28, 0.12, 0.28)
  g.add(plate)
  return g
}

function makeRack(color: number, accent: number, layers = 4, nvidia = false) {
  const g = new THREE.Group()
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, layers * 0.28 + 0.18, 0.96),
    new THREE.MeshStandardMaterial({
      color,
      metalness: 0.68,
      roughness: 0.26,
      emissive: accent,
      emissiveIntensity: 0.08,
    }),
  )
  chassis.position.y = (layers * 0.28) / 2 - 0.12
  const chassisEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(chassis.geometry),
    new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.45 }),
  )
  chassisEdges.position.copy(chassis.position)
  g.add(chassis, chassisEdges)

  for (let i = 0; i < layers; i++) {
    const tray = makeGpuTray(accent, nvidia && i === layers - 1)
    tray.position.y = i * 0.28
    g.add(tray)
  }

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.66, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: 0x0d1520, metalness: 0.5, roughness: 0.4, emissive: accent, emissiveIntensity: 0.1 }),
  )
  pedestal.position.y = -0.22
  g.add(pedestal)
  return g
}

function curveBetween(a: THREE.Vector3, b: THREE.Vector3, lift = 0.8) {
  const mid = a.clone().lerp(b, 0.5)
  mid.y += lift
  return new THREE.CatmullRomCurve3([a, mid, b])
}

export function ClusterScene({ filter, reducedMotion }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const filterRef = useRef(filter)
  filterRef.current = filter

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0a0e17, 0.028)

    const camera = new THREE.OrthographicCamera(-8, 8, 5, -5, 0.1, 80)
    camera.position.set(11, 10.5, 11)
    camera.lookAt(0, 0.4, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    scene.add(new THREE.AmbientLight(0x8fb4d8, 0.48))
    const key = new THREE.DirectionalLight(0xc8e8ff, 1.25)
    key.position.set(6, 12, 4)
    scene.add(key)
    const rim = new THREE.PointLight(0x4cc9f0, 22, 32)
    rim.position.set(-4, 5, -3)
    scene.add(rim)
    const nvidiaLight = new THREE.PointLight(0x76b900, 16, 18)
    nvidiaLight.position.set(4.8, 2.2, -3.6)
    scene.add(nvidiaLight)
    const fill = new THREE.PointLight(0xff8a4c, 10, 16)
    fill.position.set(3, 3, 3)
    scene.add(fill)

    const grid = new THREE.GridHelper(30, 40, 0x1a3a52, 0x102033)
    grid.position.y = -0.62
    scene.add(grid)

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(8.2, 72),
      new THREE.MeshBasicMaterial({ color: 0x0d1322, transparent: true, opacity: 0.62 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -0.61
    scene.add(floor)

    const glow = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 48),
      new THREE.MeshBasicMaterial({ color: 0x4cc9f0, transparent: true, opacity: 0.1 }),
    )
    glow.rotation.x = -Math.PI / 2
    glow.position.y = -0.58
    scene.add(glow)

    const hologram = new THREE.Mesh(
      new THREE.CylinderGeometry(2.15, 2.15, 0.02, 48),
      new THREE.MeshBasicMaterial({ color: 0x76b900, transparent: true, opacity: 0.18 }),
    )
    hologram.position.y = 1.55
    scene.add(hologram)

    const core = new THREE.Group()
    const cloud = new THREE.Group()
    const k8s = new THREE.Group()
    const nvidia = new THREE.Group()
    const devops = new THREE.Group()
    const streamsGroup = new THREE.Group()
    scene.add(core, cloud, k8s, nvidia, devops, streamsGroup)

    const racks: THREE.Object3D[] = []
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        const factory = x === 0 && z === 0
        const rack = makeRack(0x101926, factory ? 0x76b900 : 0x4cc9f0, 4, factory)
        rack.position.set(x * 1.18, -0.18, z * 1.18)
        core.add(rack)
        racks.push(rack)
      }
    }

    const placeNode = (group: THREE.Group, pos: [number, number, number], accent: number, factory = false) => {
      const node = makeRack(0x101820, accent, 2, factory)
      node.scale.setScalar(0.86)
      node.position.set(...pos)
      group.add(node)
      return node
    }

    placeNode(devops, [-5.4, -0.12, 3.6], 0xff8a4c)
    placeNode(devops, [-4.3, -0.12, 4.4], 0xe4c36a)
    placeNode(nvidia, [4.8, -0.08, -4.2], 0x76b900, true)
    placeNode(nvidia, [5.6, -0.08, -3.3], 0xa8e05a, true)
    placeNode(k8s, [4.6, -0.12, 3.8], 0x7b93ff)
    placeNode(k8s, [5.5, -0.12, 4.5], 0x4cc9f0)
    placeNode(cloud, [-4.8, -0.12, -3.8], 0x4cc9f0)
    placeNode(cloud, [-5.6, -0.12, -2.9], 0x4285f4)

    const chips: THREE.Mesh[] = []
    const chipSpots: [number, number, number, number][] = [
      [0, 2.05, 0, 0x76b900],
      [-2.4, 1.6, 1.8, 0x4cc9f0],
      [2.6, 1.7, -1.6, 0xff8a4c],
      [1.8, 1.9, 2.2, 0x7b93ff],
      [-2.1, 1.5, -2.0, 0x2dd4bf],
    ]
    chipSpots.forEach(([x, y, z, color]) => {
      const chip = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.08, 0.42),
        new THREE.MeshStandardMaterial({ color: 0x14202c, metalness: 0.7, roughness: 0.25, emissive: color, emissiveIntensity: 0.45 }),
      )
      chip.position.set(x, y, z)
      scene.add(chip)
      chips.push(chip)
    })

    const streams: Stream[] = []
    const addStream = (
      from: THREE.Vector3,
      to: THREE.Vector3,
      color: number,
      group: ClusterFilter | 'all',
      lift = 0.9,
    ) => {
      const curve = curveBetween(from, to, lift)
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 80, 0.05, 10, false),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.82 }),
      )
      streamsGroup.add(tube)
      const glowTube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 64, 0.09, 8, false),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.12, depthWrite: false }),
      )
      streamsGroup.add(glowTube)

      const count = 36
      const positions = new Float32Array(count * 3)
      const speeds = new Float32Array(count)
      for (let i = 0; i < count; i++) speeds[i] = 0.08 + Math.random() * 0.18
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const particles = new THREE.Points(
        geo,
        new THREE.PointsMaterial({ color, size: 0.13, transparent: true, opacity: 0.95, depthWrite: false }),
      )
      streamsGroup.add(particles)
      streams.push({ curve, particles, speeds, group })
    }

    addStream(new THREE.Vector3(-5.2, 0.35, 4.0), new THREE.Vector3(-1.2, 0.45, 1.1), 0xff8a4c, 'devops', 1.15)
    addStream(new THREE.Vector3(1.2, 0.45, -1.1), new THREE.Vector3(5.1, 0.35, -3.8), 0x76b900, 'nvidia', 1.25)
    addStream(new THREE.Vector3(1.1, 0.35, 1.1), new THREE.Vector3(5.0, 0.3, 4.1), 0x7b93ff, 'k8s', 1.05)
    addStream(new THREE.Vector3(-1.1, 0.35, -1.1), new THREE.Vector3(-5.1, 0.3, -3.4), 0x4cc9f0, 'cloud', 1.05)

    const ringMat = (color: number, opacity: number) =>
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide })
    const rings = [2.55, 3.25, 4.05, 4.85].map((r, i) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r, r + 0.03, 96),
        ringMat(i === 1 ? 0x76b900 : i === 2 ? 0xff8a4c : i === 3 ? 0x7b93ff : 0x4cc9f0, 0.5),
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.y = 0.02 + i * 0.012
      scene.add(ring)
      return ring
    })

    const applyFilter = () => {
      const f = filterRef.current
      const show = (name: ClusterFilter) => f === 'all' || f === name
      cloud.visible = show('cloud')
      k8s.visible = show('k8s')
      nvidia.visible = show('nvidia')
      devops.visible = show('devops')
      streamsGroup.visible = true
    }

    const resize = () => {
      const w = mount.clientWidth || 1
      const h = mount.clientHeight || 1
      const aspect = w / h
      const frustum = w < 768 ? 7.2 : 6.1
      camera.left = -frustum * aspect
      camera.right = frustum * aspect
      camera.top = frustum
      camera.bottom = -frustum
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
      renderer.setSize(w, h, true)
    }
    resize()

    let raf = 0
    let running = true
    const clock = new THREE.Clock()
    const tmp = new THREE.Vector3()

    const tick = () => {
      if (!running) return
      const t = clock.getElapsedTime()
      applyFilter()
      if (!reducedMotion) {
        camera.position.x = 11 + Math.sin(t * 0.16) * 0.28
        camera.position.z = 11 + Math.cos(t * 0.13) * 0.22
        camera.lookAt(0, 0.45, 0)
        rings[0].rotation.z = t * 0.18
        rings[1].rotation.z = -t * 0.12
        rings[2].rotation.z = t * 0.08
        rings[3].rotation.z = -t * 0.05
        hologram.rotation.y = t * 0.2
        racks.forEach((rack, i) => {
          rack.position.y = Math.sin(t * 1.15 + i) * 0.03
        })
        chips.forEach((chip, i) => {
          chip.position.y = chipSpots[i][1] + Math.sin(t * 1.4 + i) * 0.08
          chip.rotation.y = t * 0.6 + i
          chip.rotation.x = Math.sin(t + i) * 0.2
        })
        streams.forEach((s, si) => {
          const attr = s.particles.geometry.getAttribute('position') as THREE.BufferAttribute
          for (let i = 0; i < s.speeds.length; i++) {
            const u = (t * s.speeds[i] + i / s.speeds.length + si * 0.13) % 1
            s.curve.getPoint(u, tmp)
            attr.setXYZ(i, tmp.x, tmp.y, tmp.z)
          }
          attr.needsUpdate = true
        })
      }
      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }

    const onVis = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        clock.getDelta()
        tick()
      }
    }
    document.addEventListener('visibilitychange', onVis)
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    tick()

    return () => {
      running = false
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVis)
      ro.disconnect()
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        const mat = mesh.material
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else if (mat) mat.dispose()
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [reducedMotion])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}
