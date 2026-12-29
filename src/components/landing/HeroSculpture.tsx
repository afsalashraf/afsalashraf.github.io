import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type Props = {
  scrollRef: { current: number }
  reducedMotion: boolean
}

export function HeroSculpture({ scrollRef, reducedMotion }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ active: false, x: 0, y: 0, rx: 0, ry: 0 })

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const baseZ = isMobile ? 10.4 : 9.1
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40)
    camera.position.set(0, 0, baseZ)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'

    const geo = new THREE.TorusKnotGeometry(1.05, 0.3, isMobile ? 140 : 240, isMobile ? 18 : 32)

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uWarp: { value: reducedMotion ? 0.35 : 1 },
    }

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uScroll;
        uniform float uWarp;
        varying vec3 vNormal;
        varying vec3 vPos;
        varying float vDisplace;

        void main() {
          vec3 pos = position;
          float n =
            sin(pos.x * 3.4 + uTime * 0.7) * cos(pos.y * 2.8 - uTime * 0.55) +
            sin(pos.z * 4.1 + uTime * 0.42);
          float pull = uMouse.x * pos.y * 0.18 + uMouse.y * pos.x * 0.14;
          float disp = uWarp * (0.09 * n + 0.07 * pull + 0.05 * uScroll * sin(pos.y * 2.0));
          pos += normal * disp;
          vDisplace = disp;
          vNormal = normalize(normalMatrix * normal);
          vPos = pos;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPos;
        varying float vDisplace;
        uniform float uTime;

        void main() {
          vec3 n = normalize(vNormal);
          vec3 view = normalize(-vPos);
          float fresnel = pow(1.0 - max(dot(n, view), 0.0), 2.4);
          vec3 light = normalize(vec3(0.45, 0.8, 0.55));
          float diff = max(dot(n, light), 0.0);
          float spec = pow(max(dot(reflect(-light, n), view), 0.0), 48.0);
          vec3 base = mix(vec3(0.18, 0.42, 0.72), vec3(0.78, 0.9, 1.0), diff);
          vec3 irid = vec3(
            0.45 + 0.45 * sin(uTime * 0.4 + vDisplace * 18.0),
            0.62 + 0.3 * sin(uTime * 0.3 + vDisplace * 12.0 + 1.2),
            0.95
          );
          vec3 color = base * 0.55 + irid * fresnel * 0.85 + vec3(1.0) * spec * 0.7;
          color += vec3(0.08, 0.16, 0.28) * (0.5 + 0.5 * n.y);
          gl_FragColor = vec4(color, 0.96);
        }
      `,
      transparent: true,
    })

    const mesh = new THREE.Mesh(geo, material)
    const sculpture = new THREE.Group()
    sculpture.add(mesh)
    scene.add(sculpture)
    sculpture.scale.setScalar(isMobile ? 0.72 : 0.78)

    const wire = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color: 0x9ad7ff,
        wireframe: true,
        transparent: true,
        opacity: 0.05,
      }),
    )
    wire.scale.setScalar(1.015)
    mesh.add(wire)

    const ringGeo = new THREE.TorusGeometry(1.72, 0.007, 12, 180)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.28 })
    const ringA = new THREE.Mesh(ringGeo, ringMat)
    const ringB = new THREE.Mesh(ringGeo, ringMat.clone())
    ringA.rotation.x = Math.PI / 2.4
    ringB.rotation.x = Math.PI / 1.7
    ringB.rotation.y = 0.6
    scene.add(ringA, ringB)

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      const w = mount.clientWidth || 1
      const h = mount.clientHeight || 1
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 1.75)
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h, true)
    }
    resize()

    const onPointer = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      mouse.tx = nx
      mouse.ty = ny
      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.x
        const dy = e.clientY - dragRef.current.y
        dragRef.current.ry += dx * 0.005
        dragRef.current.rx += dy * 0.004
        dragRef.current.x = e.clientX
        dragRef.current.y = e.clientY
      }
    }

    const onDown = (e: PointerEvent) => {
      dragRef.current.active = true
      dragRef.current.x = e.clientX
      dragRef.current.y = e.clientY
      renderer.domElement.setPointerCapture(e.pointerId)
    }
    const onUp = (e: PointerEvent) => {
      dragRef.current.active = false
      try {
        renderer.domElement.releasePointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
    }

    window.addEventListener('pointermove', onPointer, { passive: true })
    renderer.domElement.addEventListener('pointerdown', onDown)
    renderer.domElement.addEventListener('pointerup', onUp)
    renderer.domElement.addEventListener('pointercancel', onUp)
    window.addEventListener('resize', resize)

    let raf = 0
    let running = true
    const clock = new THREE.Clock()

    const tick = () => {
      if (!running) return
      const t = clock.getElapsedTime()
      mouse.x += (mouse.tx - mouse.x) * 0.06
      mouse.y += (mouse.ty - mouse.y) * 0.06
      uniforms.uTime.value = reducedMotion ? 0.4 : t
      uniforms.uMouse.value.set(mouse.x, -mouse.y)
      uniforms.uScroll.value = scrollRef.current

      const idle = reducedMotion ? 0 : t * 0.18
      sculpture.rotation.x = dragRef.current.rx + mouse.y * 0.28 + Math.sin(idle * 0.6) * 0.08
      sculpture.rotation.y = dragRef.current.ry + mouse.x * 0.42 + idle
      sculpture.rotation.z = mouse.x * 0.08
      ringA.rotation.z = idle * 0.6 + scrollRef.current * 0.8
      ringB.rotation.z = -idle * 0.45 - scrollRef.current * 0.5
      camera.position.z = baseZ - scrollRef.current * 0.8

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
    tick()

    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('resize', resize)
      renderer.domElement.removeEventListener('pointerdown', onDown)
      renderer.domElement.removeEventListener('pointerup', onUp)
      renderer.domElement.removeEventListener('pointercancel', onUp)
      ro.disconnect()
      geo.dispose()
      material.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      ;(ringB.material as THREE.Material).dispose()
      ;(wire.material as THREE.Material).dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [reducedMotion, scrollRef])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0"
      data-cursor="DRAG"
      aria-hidden="true"
    />
  )
}
