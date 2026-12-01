import { useEffect, useRef, useState } from 'react'
import { globeColors, globeTexture } from '../../data/reach'

/* The map texture is a Miller cylindrical projection, not equirectangular, and it is cropped:
   it runs from about 180.4W to 169.5E and from about 85.2N to 63.3S (no Antarctica).
   These constants were fitted by least squares against 30 coastline landmarks measured in
   the 4096 x 2239 image (rms error about 0.6 degrees). All are in image pixels. */
const MAP_W = 4096
const MAP_H = 2239
const EQUATOR_Y = 1378.5 // row of latitude 0
const GREENWICH_X = 2111.6 // column of longitude 0
const PX_PER_RAD = 670.4 // same scale on both axes, as Miller requires

const DEG = Math.PI / 180
const millerY = (lat: number) => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat))
const millerLat = (y: number) => (Math.atan(Math.exp(y / 1.25)) - Math.PI / 4) / 0.4

// Geographic window of the image, pulled in by one pixel so edge texels never bleed
const LON_LEFT = (1 - GREENWICH_X) / PX_PER_RAD
const LON_SPAN = (MAP_W - 2) / PX_PER_RAD
const LAT_TOP = millerLat((EQUATOR_Y - 1) / PX_PER_RAD)
const LAT_BOTTOM = millerLat((EQUATOR_Y - (MAP_H - 1)) / PX_PER_RAD)

const START_LON = -98 // North America
const TILT = 0.66 // radians, about 38 degrees north: North America sits at the center of the disc
const TILT_LIMIT = 1.05
const AUTO_SPEED = 0.07 // radians per second
const CAMERA_DISTANCE = 4.27 // globe fills 90% of the square at a 30 degree field of view

/** Rotation about Y that brings a longitude (degrees) to face the camera. */
const yawFor = (lonDeg: number) => -(lonDeg + 90) * DEG

function devStartLon(): number | null {
  if (!import.meta.env.DEV) return null
  // DEV only: ?globeLon=77 holds the globe still on that longitude, to check the projection
  const raw = new URLSearchParams(window.location.search).get('globeLon')
  if (raw === null || raw === '') return null
  const value = Number(raw)
  return Number.isFinite(value) ? value : null
}

export default function Globe() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || fallback) return

    let cancelled = false
    let teardown: (() => void) | undefined

    const start = async () => {
      let THREE: typeof import('three')
      try {
        THREE = await import('three')
      } catch {
        if (!cancelled) setFallback(true)
        return
      }
      if (cancelled) return

      const canvas = document.createElement('canvas')
      canvas.className = 'reach__canvas'
      canvas.tabIndex = 0
      canvas.setAttribute('role', 'img')
      canvas.setAttribute(
        'aria-label',
        `${globeTexture.alt}. Drag or use the arrow keys to rotate the globe.`,
      )

      let renderer: import('three').WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      } catch {
        setFallback(true)
        return
      }
      renderer.setClearColor(0x000000, 0)
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.toneMapping = THREE.NoToneMapping

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20)
      camera.position.set(0, 0, CAMERA_DISTANCE)

      const globe = new THREE.Group()
      scene.add(globe)

      // Ocean everywhere, including the polar caps and the strip the image does not cover
      const oceanGeometry = new THREE.SphereGeometry(0.997, 64, 48)
      const oceanMaterial = new THREE.MeshBasicMaterial({ color: globeColors.ocean })
      globe.add(new THREE.Mesh(oceanGeometry, oceanMaterial))

      // The map: a sphere patch covering exactly the image's window. three puts longitude
      // 180W at phi 0, so phi = longitude + 180 degrees. Rows are even in latitude, so the
      // v coordinate of each vertex is recomputed with the Miller formula.
      const mapGeometry = new THREE.SphereGeometry(
        1,
        192,
        128,
        LON_LEFT + Math.PI,
        LON_SPAN,
        Math.PI / 2 - LAT_TOP,
        LAT_TOP - LAT_BOTTOM,
      )
      const position = mapGeometry.attributes.position
      const uv = mapGeometry.attributes.uv
      for (let i = 0; i < uv.count; i += 1) {
        const lat = Math.asin(Math.max(-1, Math.min(1, position.getY(i))))
        const row = EQUATOR_Y - PX_PER_RAD * millerY(lat)
        const u = (1 + uv.getX(i) * (MAP_W - 2)) / MAP_W
        uv.setXY(i, u, 1 - row / MAP_H)
      }
      uv.needsUpdate = true

      const mapMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff })
      const mapMesh = new THREE.Mesh(mapGeometry, mapMaterial)
      mapMesh.visible = false
      globe.add(mapMesh)

      // A faint lighter rim so the sphere reads as round
      const rimGeometry = new THREE.SphereGeometry(1.003, 64, 48)
      const rimMaterial = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { tint: { value: new THREE.Color('#e9e8ec') } },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 tint;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float edge = 1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0);
            gl_FragColor = vec4(tint, pow(edge, 3.5) * 0.42);
            #include <colorspace_fragment>
          }`,
      })
      scene.add(new THREE.Mesh(rimGeometry, rimMaterial))

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const heldLon = devStartLon()
      let yaw = yawFor(heldLon ?? START_LON)
      let tilt = TILT
      let velocity = AUTO_SPEED
      let dragging = false
      let visible = false
      let ready = false
      let frame = 0
      let lastTime = 0
      let radiansPerPixel = 0.005

      const draw = () => {
        globe.rotation.set(tilt, yaw, 0)
        renderer.render(scene, camera)
      }

      const moving = () => !reducedMotion.matches && heldLon === null

      const tick = (time: number) => {
        frame = 0
        const dt = Math.min((time - lastTime) / 1000, 0.05)
        lastTime = time
        if (!dragging) {
          // Inertia after a drag settles back into the slow auto-rotation
          velocity += (AUTO_SPEED - velocity) * (1 - Math.exp(-dt * 1.8))
          yaw += velocity * dt
          tilt += (TILT - tilt) * (1 - Math.exp(-dt * 0.6))
        }
        draw()
        schedule()
      }

      const schedule = () => {
        if (frame || !ready || !visible || !moving()) return
        lastTime = performance.now()
        frame = requestAnimationFrame(tick)
      }

      const halt = () => {
        if (frame) cancelAnimationFrame(frame)
        frame = 0
      }

      const resize = () => {
        const size = Math.round(stage.clientWidth)
        if (!size) return
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(size, size, false)
        // One pixel of drag moves the surface under the pointer by about one pixel
        radiansPerPixel = 1 / (0.45 * size)
        if (ready) draw()
      }

      const texture = new THREE.TextureLoader().load(
        globeTexture.src,
        () => {
          if (cancelled) return
          mapMaterial.map = texture
          mapMaterial.needsUpdate = true
          mapMesh.visible = true
          ready = true
          stage.append(canvas)
          resize()
          draw()
          schedule()
        },
        undefined,
        () => {
          if (!cancelled) setFallback(true)
        },
      )
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
      texture.wrapS = THREE.ClampToEdgeWrapping
      texture.wrapT = THREE.ClampToEdgeWrapping

      // Drag to rotate
      let pointerId = -1
      let lastX = 0
      let lastY = 0
      let lastMove = 0

      const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        pointerId = event.pointerId
        dragging = true
        velocity = 0
        lastX = event.clientX
        lastY = event.clientY
        lastMove = performance.now()
        canvas.setPointerCapture(pointerId)
        canvas.classList.add('reach__canvas--dragging')
      }

      const onPointerMove = (event: PointerEvent) => {
        if (!dragging || event.pointerId !== pointerId) return
        const now = performance.now()
        const dx = (event.clientX - lastX) * radiansPerPixel
        const dy = (event.clientY - lastY) * radiansPerPixel
        const dt = Math.max((now - lastMove) / 1000, 0.001)
        lastX = event.clientX
        lastY = event.clientY
        lastMove = now
        yaw += dx
        tilt = Math.max(-TILT_LIMIT, Math.min(TILT_LIMIT, tilt + dy))
        // Smoothed release speed, capped so a flick never spins wildly
        const instant = Math.max(-6, Math.min(6, dx / dt))
        velocity = velocity * 0.6 + instant * 0.4
        if (!frame) draw()
      }

      const onPointerEnd = (event: PointerEvent) => {
        if (event.pointerId !== pointerId) return
        dragging = false
        pointerId = -1
        if (performance.now() - lastMove > 120) velocity = 0
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId)
        canvas.classList.remove('reach__canvas--dragging')
        schedule()
      }

      const onKeyDown = (event: KeyboardEvent) => {
        const step = 0.12
        if (event.key === 'ArrowLeft') yaw -= step
        else if (event.key === 'ArrowRight') yaw += step
        else if (event.key === 'ArrowUp') tilt = Math.max(-TILT_LIMIT, tilt - step)
        else if (event.key === 'ArrowDown') tilt = Math.min(TILT_LIMIT, tilt + step)
        else return
        event.preventDefault()
        if (ready && !frame) draw()
      }

      canvas.addEventListener('pointerdown', onPointerDown)
      canvas.addEventListener('pointermove', onPointerMove)
      canvas.addEventListener('pointerup', onPointerEnd)
      canvas.addEventListener('pointercancel', onPointerEnd)
      canvas.addEventListener('keydown', onKeyDown)

      const onMotionChange = () => {
        if (moving()) schedule()
        else halt()
      }
      reducedMotion.addEventListener('change', onMotionChange)

      // Pause when off screen
      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible) schedule()
        else halt()
      })
      visibility.observe(stage)

      const resizer = new ResizeObserver(resize)
      resizer.observe(stage)

      teardown = () => {
        halt()
        visibility.disconnect()
        resizer.disconnect()
        reducedMotion.removeEventListener('change', onMotionChange)
        canvas.removeEventListener('pointerdown', onPointerDown)
        canvas.removeEventListener('pointermove', onPointerMove)
        canvas.removeEventListener('pointerup', onPointerEnd)
        canvas.removeEventListener('pointercancel', onPointerEnd)
        canvas.removeEventListener('keydown', onKeyDown)
        canvas.remove()
        texture.dispose()
        oceanGeometry.dispose()
        oceanMaterial.dispose()
        mapGeometry.dispose()
        mapMaterial.dispose()
        rimGeometry.dispose()
        rimMaterial.dispose()
        renderer.dispose()
        renderer.forceContextLoss()
      }
      if (cancelled) teardown()
    }

    // Load three only when the section is close to the viewport
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        nearby.disconnect()
        void start()
      },
      { rootMargin: '600px 0px' },
    )
    nearby.observe(stage)

    return () => {
      cancelled = true
      nearby.disconnect()
      teardown?.()
    }
  }, [fallback])

  if (fallback) {
    return (
      <img
        className="reach__map"
        src={globeTexture.src}
        width={globeTexture.width}
        height={globeTexture.height}
        alt={globeTexture.alt}
        loading="lazy"
        decoding="async"
      />
    )
  }

  return <div ref={stageRef} className="reach__stage" />
}
