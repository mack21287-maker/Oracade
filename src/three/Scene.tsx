import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { usePointer, useReducedMotion, useMediaQuery, clamp } from '../hooks'

type FieldProps = { count: number; reduced: boolean }

/** Slow floating gold + white particles. */
function Particles({ count, reduced }: FieldProps) {
  const points = useRef<THREE.Points>(null)

  const { positions, colors, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const gold = new THREE.Color('#e8b33a')
    const white = new THREE.Color('#ffffff')
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2
      const c = Math.random() < 0.38 ? gold : white
      const dim = 0.35 + Math.random() * 0.65
      colors[i * 3] = c.r * dim
      colors[i * 3 + 1] = c.g * dim
      colors[i * 3 + 2] = c.b * dim
      speeds[i] = 0.15 + Math.random() * 0.5
    }
    return { positions, colors, speeds }
  }, [count])

  const base = useMemo(() => positions.slice(), [positions])

  useFrame((state) => {
    const pts = points.current
    if (!pts) return
    const t = state.clock.elapsedTime
    if (reduced) return
    const attr = pts.geometry.attributes.position as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3 + 1] = base[i3 + 1] + Math.sin(t * speeds[i] * 0.4 + i) * 0.35
      arr[i3] = base[i3] + Math.cos(t * speeds[i] * 0.28 + i * 0.5) * 0.25
    }
    attr.needsUpdate = true
    pts.rotation.z = Math.sin(t * 0.04) * 0.04
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** Faint glowing horizon grid. */
function Grid({ reduced }: { reduced: boolean }) {
  const grid = useRef<THREE.LineSegments>(null)

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const verts: number[] = []
    const half = 20
    const step = 1.6
    for (let x = -half; x <= half; x += step) {
      verts.push(x, 0, -half, x, 0, half)
    }
    for (let z = -half; z <= half; z += step) {
      verts.push(-half, 0, z, half, 0, z)
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3))
    return g
  }, [])

  useFrame((state) => {
    if (!grid.current || reduced) return
    grid.current.position.z = (state.clock.elapsedTime * 0.35) % 1.6
  })

  return (
    <lineSegments ref={grid} geometry={geometry} position={[0, -5.2, 0]}>
      <lineBasicMaterial color="#e8b33a" transparent opacity={0.085} />
    </lineSegments>
  )
}

/** Parallaxes the whole rig toward the pointer / gyro. */
function Rig({ reduced }: { reduced: boolean }) {
  const pointer = usePointer(!reduced)
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3())

  useFrame((_, delta) => {
    if (reduced) return
    const p = pointer.current
    target.current.set(clamp(p.x, -1, 1) * 0.9, clamp(-p.y, -1, 1) * 0.55, 10)
    camera.position.lerp(target.current, 1 - Math.pow(0.001, delta))
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Scene() {
  const reduced = useReducedMotion()
  const isMobile = useMediaQuery('(max-width: 900px)')
  const count = isMobile ? 260 : 900

  return (
    <div className="scene-layer" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
        camera={{ position: [0, 0, 10], fov: 55 }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <Particles count={count} reduced={reduced} />
        <Grid reduced={reduced} />
        <Rig reduced={reduced} />
      </Canvas>
    </div>
  )
}
