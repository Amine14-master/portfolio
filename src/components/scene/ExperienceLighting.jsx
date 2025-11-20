import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'

export function ExperienceLighting() {
  const { scene } = useThree()

  useMemo(() => {
    if (!scene.fog) return
    scene.fog.color.set('#040615')
  }, [scene])

  return (
    <>
      <ambientLight intensity={0.9} color="#c5e8ff" />

      <directionalLight
        castShadow
        position={[10, 20, 12]}
        intensity={1.25}
        color="#ffffff"
        shadow-mapSize={[2048, 2048]}
      />

      <spotLight
        position={[-12, 15, -8]}
        angle={0.85}
        penumbra={0.65}
        intensity={1.1}
        color="#ff71d1"
        castShadow
      />

      <spotLight
        position={[6, 11, 16]}
        angle={0.75}
        penumbra={0.55}
        intensity={1.0}
        color="#4df5ff"
        castShadow
      />

      <Environment resolution={256} frames={1} background={false}>
        <group rotation={[0, Math.PI / 3, 0]}>
          <Lightformer
            intensity={7}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 10, 0]}
            scale={[30, 30, 1]}
          />
          <Lightformer
            intensity={5}
            color="#ff1ecd"
            position={[-12, 6, -10]}
            scale={[10, 10, 1]}
          />
          <Lightformer
            intensity={4}
            color="#35f8ff"
            position={[10, 5, 12]}
            scale={[8, 8, 1]}
          />
        </group>
      </Environment>
    </>
  )
}
