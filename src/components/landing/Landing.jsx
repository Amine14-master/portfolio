import { Suspense } from 'react'
import PropTypes from 'prop-types'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { useRef } from 'react'

function MagneticStars() {
  const groupRef = useRef(null)
  const { mouse, viewport } = useThree()

  useFrame(() => {
    if (!groupRef.current) return

    // Map mouse to a smaller, controlled area so the motion feels organized
    const targetX = mouse.x * viewport.width * 0.25
    const targetY = mouse.y * viewport.height * 0.12

    // Smooth, elastic-like movement without jitter
    const lerpFactor = 0.06
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * lerpFactor
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * lerpFactor

    groupRef.current.rotation.z += 0.1 * (1 / 60)
  })

  return (
    <>
      <color attach="background" args={["#020312"]} />
      <fog attach="fog" args={["#020312", 6, 20]} />
      <ambientLight intensity={0.8} />

      {/* Static background stars for structure */}
      <Sparkles
        count={320}
        speed={0.25}
        size={1.2}
        scale={[24, 10, 24]}
        color="#1f2937"
      />

      {/* Foreground magnetic star cluster that follows the mouse in a compact circle */}
      <group ref={groupRef}>
        <Sparkles
          count={80}
          speed={0.9}
          size={2.1}
          scale={[3.2, 3.2, 3.2]}
          color="#35f8ff"
        />
      </group>
    </>
  )
}

export function Landing({ onStart }) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950"
    >
      <Canvas
        shadows
        camera={{ position: [0, 2.5, 7], fov: 50 }}
        gl={{ antialias: true, physicallyCorrectLights: true }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <MagneticStars />
        </Suspense>
      </Canvas>

      <div className="relative z-10 flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={onStart}
          className="pointer-events-auto rounded-full border border-aurora-cyan/60 bg-slate-950/80 px-10 py-4 text-lg font-medium text-slate-50 shadow-[0_0_40px_rgba(53,248,255,0.55)] backdrop-blur-xl transition hover:border-white/80 hover:bg-slate-900/90 hover:shadow-[0_0_55px_rgba(255,30,205,0.6)]"
        >
          Start
        </button>
      </div>
    </div>
  )
}

Landing.propTypes = {
  onStart: PropTypes.func.isRequired,
}
